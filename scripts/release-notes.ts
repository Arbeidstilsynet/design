/**
 * Uses the version from changelog.json, where each change is listed once, for the release PR and
 * the GitHub release. Runs in the Release workflow after changesets/action.
 *
 * Usage: tsx scripts/release-notes.ts <command>
 *   pr-body  replaces the changes per package in the release PR body. changesets/action rewrites
 *            the body each time and leaves the workspace on the release branch, with the new
 *            version. Needs PR_NUMBER.
 *   release  creates the GitHub release vX.Y.Z when the commit changes the version, unless it
 *            exists, so a rerun after a failure creates it. Releases are immutable, so it fails
 *            rather than create one with missing or wrong notes, or on a tag at another commit.
 *            Needs GITHUB_SHA and PREVIOUS_VERSION, the version before the commit. Writes
 *            `released=true` to GITHUB_OUTPUT when the commit changes the version.
 *
 * Both need GH_TOKEN and GITHUB_REPOSITORY, and fail when the version isn't in changelog.json.
 */
import fs from "node:fs";
import { pathToFileURL } from "node:url";
import { readReleaseNotes } from "./group-changelogs";

// A PR body can be at most 65536 characters
const MAX_PR_NOTES = 60_000;

/** The version of the packages, which are released together */
export function releaseVersion(packageJsons: string[]): string {
  const versions = new Set(
    packageJsons.map(
      (json) => (JSON.parse(json) as { version: string }).version,
    ),
  );
  if (versions.size !== 1) {
    throw new Error(
      `The packages have different versions, ${[...versions].join(", ")}, but are released together`,
    );
  }
  return [...versions][0]!;
}

/** The release PR body with the notes in place of everything from `# Releases` */
export function releasePrBody(
  body: string,
  notes: string,
  filesUrl: string,
): string {
  const intro = body.split(/^# Releases$/m)[0]!.trimEnd();
  const shown =
    notes.length > MAX_PR_NOTES
      ? `The changes are too long to show here. See changelog.json under [Files changed](${filesUrl}).`
      : notes;
  return `${intro}\n\n# Releases\n\n${shown}\n`;
}

/** Calls the GitHub REST API, and returns undefined for 404 Not Found */
export type GitHubApi = (
  method: "GET" | "PATCH" | "POST",
  path: string,
  body?: object,
) => Promise<unknown>;

/**
 * Creates the release vX.Y.Z at the commit, unless it exists. Fails when the tag exists at another
 * commit, since the release would use it.
 */
export async function createRelease(
  api: GitHubApi,
  version: string,
  sha: string,
  notes: string,
): Promise<"created" | "exists"> {
  const tag = `v${version}`;
  if (await api("GET", `releases/tags/${tag}`)) return "exists";
  const ref = (await api("GET", `git/ref/tags/${tag}`)) as
    | { object: { sha: string } }
    | undefined;
  if (ref && ref.object.sha !== sha)
    throw new Error(`The tag ${tag} is at ${ref.object.sha}, not at ${sha}`);
  await api("POST", "releases", {
    name: tag,
    tag_name: tag,
    target_commitish: sha,
    body: notes,
  });
  return "created";
}

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

const github: GitHubApi = async (method, path, body) => {
  const api = process.env.GITHUB_API_URL ?? "https://api.github.com";
  const response = await fetch(
    `${api}/repos/${env("GITHUB_REPOSITORY")}/${path}`,
    {
      method,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${env("GH_TOKEN")}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(body && { "Content-Type": "application/json" }),
      },
      ...(body && { body: JSON.stringify(body) }),
    },
  );
  if (method === "GET" && response.status === 404) return undefined;
  if (!response.ok) {
    throw new Error(
      `${method} ${path} failed with ${response.status}: ${await response.text()}`,
    );
  }
  return response.json();
};

async function main() {
  const command = process.argv[2];
  if (command !== "pr-body" && command !== "release") {
    throw new Error("Usage: tsx scripts/release-notes.ts <pr-body|release>");
  }
  const version = releaseVersion(
    ["packages/css/package.json", "packages/react/package.json"].map((file) =>
      fs.readFileSync(file, "utf8"),
    ),
  );
  if (command === "release" && env("PREVIOUS_VERSION") === version) {
    console.log(`v${version} was released before this commit`);
    return;
  }
  const notes = await readReleaseNotes(version);
  if (!notes) throw new Error(`No version ${version} in changelog.json`);

  if (command === "release") {
    const result = await createRelease(
      github,
      version,
      env("GITHUB_SHA"),
      notes,
    );
    console.log(
      result === "created"
        ? `Created the release v${version}`
        : `The release v${version} exists`,
    );
    if (process.env.GITHUB_OUTPUT)
      fs.appendFileSync(process.env.GITHUB_OUTPUT, "released=true\n");
    return;
  }

  const pr = env("PR_NUMBER");
  const server = process.env.GITHUB_SERVER_URL ?? "https://github.com";
  const filesUrl = `${server}/${env("GITHUB_REPOSITORY")}/pull/${pr}/files`;
  const pull = (await github("GET", `pulls/${pr}`)) as
    | { body: string | null }
    | undefined;
  if (!pull) throw new Error(`No PR #${pr}`);
  const { body } = pull;
  await github("PATCH", `pulls/${pr}`, {
    body: releasePrBody(body ?? "", notes, filesUrl),
  });
  console.log(`Showed v${version} from changelog.json in #${pr}`);
}

if (import.meta.url === pathToFileURL(process.argv[1]!).href) {
  await main();
}
