/**
 * Uses the version from changelog.json, where each change is listed once, for the release PR and
 * the GitHub release. Runs in the Release workflow after changesets/action.
 *
 * Usage: tsx scripts/release-notes.ts <command>
 *   pr-body  replaces the changes per package in the release PR body. changesets/action rewrites
 *            the body each time and leaves the workspace on the release branch, with the new
 *            version. Needs PR_NUMBER.
 *   release  creates the GitHub release vX.Y.Z when changesets published the version or the
 *            commit changes it, unless it exists, so a rerun after a failure creates it. Releases
 *            are immutable, so it fails rather than create one with missing or wrong notes, or on
 *            a tag at another commit. Needs GITHUB_SHA, PREVIOUS_VERSION, the version before the
 *            commit, and PUBLISHED. Writes `released=true` to GITHUB_OUTPUT when it releases.
 *
 * Both need GH_TOKEN and GITHUB_REPOSITORY, and fail when the version isn't in changelog.json.
 */
import { type ExecFileSyncOptions, execFileSync } from "node:child_process";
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

/**
 * Whether the run releases the version: changesets published it, e.g. after a fix to a failed
 * publish, or the commit changes it, e.g. on a rerun after the release failed
 */
export const releasesVersion = (
  version: string,
  previousVersion: string,
  published: boolean,
) => published || previousVersion !== version;

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

/** Calls the GitHub REST API with the gh CLI, which reads GH_TOKEN */
const github: GitHubApi = async (method, path, body) => {
  const args = ["api", "--method", method];
  if (body) args.push("--input", "-");
  args.push(`repos/${env("GITHUB_REPOSITORY")}/${path}`);
  try {
    // stderr is kept for the error, so a 404 isn't logged
    const options: ExecFileSyncOptions = {
      input: body && JSON.stringify(body),
      stdio: "pipe",
    };
    // gh is found in PATH, which the GitHub Actions runner sets
    const output = execFileSync("gh", args, options).toString(); // NOSONAR
    return JSON.parse(output) as unknown;
  } catch (error) {
    const stderr = (error as { stderr?: Buffer }).stderr?.toString() ?? "";
    if (method === "GET" && stderr.includes("(HTTP 404)")) return undefined;
    throw new Error(`${method} ${path} failed: ${stderr.trim()}`, {
      cause: error,
    });
  }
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
  if (
    command === "release" &&
    !releasesVersion(
      version,
      env("PREVIOUS_VERSION"),
      process.env.PUBLISHED === "true",
    )
  ) {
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
