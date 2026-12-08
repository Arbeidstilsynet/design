// Based on scripts/group-changelogs.ts in digdir/designsystemet (MIT).
/**
 * Builds changelog.json from the package changelogs: one entry per version, where a change that
 * several packages share is listed once, with those packages. Its shape is in changelog-types.ts.
 *
 * Usage: tsx scripts/group-changelogs.ts [option]
 *   (none)               adds the versions missing from changelog.json
 *   --all                rebuilds every version, losing edits made by hand
 *   --release <version>  prints the version as markdown, for the GitHub release and the release PR
 *   --check              checks changelog.json, that every package is listed, and the changesets
 *
 * Versions already in changelog.json are kept, so they can be edited by hand, e.g. to merge two
 * changes. The `version` script runs this after postprocess-changelogs.ts, which writes the
 * `Released:` dates it reads.
 */
import { promises as fs } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import type { ListItem, Nodes } from "mdast";
import { fromMarkdown as parseMarkdown } from "mdast-util-from-markdown";
import { toString as textOf } from "mdast-util-to-string";
import { CHANGELOG_PACKAGES } from "./changelog-packages";
import {
  CHANGE_HEADINGS,
  type Change,
  type Changelog,
  type ChangeType,
  NO_CHANGES,
  type Release,
} from "./changelog-types";

const ROOT = process.cwd();
const CHANGELOG_JSON = path.join(ROOT, "changelog.json");

// The first version where the packages were released together. Before it, the same version
// number was released at different times, so the versions can't be grouped.
const FIRST_VERSION = "0.4.0";

/**
 * A list item's content as it is written, without the `- ` and the indentation of the lines
 * after it. Slicing the source, instead of writing the syntax tree back out, keeps it unchanged.
 */
function itemMarkdown(source: string, item: ListItem): string {
  const first = item.children[0]?.position;
  const last = item.children.at(-1)?.position;
  if (!first || !last) return "";
  const indent = new RegExp(`^ {0,${first.start.column - 1}}`);
  return source
    .slice(first.start.offset, last.end.offset)
    .split("\n")
    .map((line, i) => (i ? line.replace(indent, "") : line))
    .join("\n");
}

/** Indents the lines after the first, so the markdown continues a list item */
const indentItem = (markdown: string) => markdown.replace(/\n(?=.)/g, "\n  ");

/** The text of a change without its markup */
const plainText = (markdown: string) => textOf(parseMarkdown(markdown)).trim();

const PACKAGE_ORDER: string[] = CHANGELOG_PACKAGES.map(
  ({ packageName }) => packageName,
);
const packageOrder = (name: string) => {
  const index = PACKAGE_ORDER.indexOf(name);
  if (index === -1)
    throw new Error(
      `${name} is not in CHANGELOG_PACKAGES in scripts/changelog-packages.ts`,
    );
  return index;
};

const PACKAGE_LABELS = new Map<string, string>(
  CHANGELOG_PACKAGES.map(({ packageName, label }) => [packageName, label]),
);

/** Biggest first */
const CHANGE_TYPES = Object.keys(CHANGE_HEADINGS) as ChangeType[];

/** Compares two `x.y.z` versions numerically */
export function compareVersions(a: string, b: string) {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number)) as [
    number[],
    number[],
  ];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i]! - y[i]!;
  return 0;
}

const RELEASED = /^Released: (\d{4}-\d{2}-\d{2})$/;

/** A version in a package's CHANGELOG.md, with its changes as they are written there */
interface PackageVersion {
  version: string;
  date: string | undefined;
  items: { type: ChangeType; markdown: string }[];
}

/** The stable versions in a package's CHANGELOG.md, in file order, down to FIRST_VERSION */
export function parsePackageChangelog(md: string): PackageVersion[] {
  const versions: PackageVersion[] = [];
  let version: PackageVersion | null = null;
  let type: ChangeType = "patch";

  for (const node of parseMarkdown(md).children) {
    if (node.type === "heading" && node.depth === 2) {
      const heading = textOf(node).trim();
      // A pre-release heading, e.g. `## 1.0.0-next.1`, ends the version before it and is left out
      const stable = /^\d+\.\d+\.\d+$/.test(heading);
      if (stable && compareVersions(heading, FIRST_VERSION) < 0) break;
      version = stable
        ? { version: heading, date: undefined, items: [] }
        : null;
      if (version) versions.push(version);
      type = "patch";
      continue;
    }
    if (!version) continue;

    if (node.type === "heading" && node.depth === 3) {
      const heading = textOf(node).trim();
      type =
        CHANGE_TYPES.find((key) => CHANGE_HEADINGS[key] === heading) ?? type;
    } else if (node.type === "paragraph") {
      const released = RELEASED.exec(textOf(node).trim());
      if (released) version.date ??= released[1];
    } else if (node.type === "list") {
      for (const item of node.children) {
        version.items.push({ type, markdown: itemMarkdown(md, item) });
      }
    }
  }
  return versions;
}

// Written by changesets-renovate, e.g. "Updated dependency `react-dropzone` to `^20.2.1`."
const isDependencyUpdate = (change: Change) =>
  plainText(change.markdown).startsWith("Updated dependency ");

/** By type, biggest first, then by text without markup. Dependency updates last in their type. */
const sortChanges = (changes: Change[]) =>
  changes
    .map((change) => ({
      change,
      text: plainText(change.markdown),
      last: isDependencyUpdate(change),
    }))
    .toSorted(
      (a, b) =>
        CHANGE_TYPES.indexOf(a.change.type) -
          CHANGE_TYPES.indexOf(b.change.type) ||
        Number(a.last) - Number(b.last) ||
        a.text.localeCompare(b.text, "en", { sensitivity: "base" }),
    )
    .map(({ change }) => change);

/** The package changelogs as one list of changes per version, newest first */
export function groupChangelogs(
  pkgs: Iterable<{ name: string; markdown: string }>,
): Release[] {
  const releases = new Map<
    string,
    { version: string; date: string | undefined; changes: Map<string, Change> }
  >();
  // Lists the packages of a change in the order of CHANGELOG_PACKAGES, and fails on any other
  const order = new Map([...pkgs].map((pkg) => [pkg, packageOrder(pkg.name)]));
  const sorted = [...order.keys()].toSorted(
    (a, b) => order.get(a)! - order.get(b)!,
  );
  for (const pkg of sorted) {
    for (const { version, date, items } of parsePackageChangelog(
      pkg.markdown,
    )) {
      const release = releases.get(version) ?? {
        version,
        date: undefined,
        changes: new Map<string, Change>(),
      };
      releases.set(version, release);

      if (!date) {
        throw new Error(
          `${pkg.name} ${version} has no "Released: YYYY-MM-DD" line in its CHANGELOG.md`,
        );
      }
      if (release.date && release.date !== date) {
        throw new Error(
          `${version} is released on both ${release.date} and ${date}, but the packages are released together`,
        );
      }
      release.date = date;

      // The same text in several package changelogs is one change
      for (const { type, markdown } of items) {
        const change: Change = release.changes.get(markdown) ?? {
          type,
          packages: [],
          markdown,
        };
        // A change is listed under the biggest bump any of its packages got
        if (CHANGE_TYPES.indexOf(type) < CHANGE_TYPES.indexOf(change.type))
          change.type = type;
        if (!change.packages.includes(pkg.name)) change.packages.push(pkg.name);
        release.changes.set(markdown, change);
      }
    }
  }
  return [...releases.values()]
    .toSorted((a, b) => compareVersions(b.version, a.version))
    .map(({ version, date, changes }) => ({
      version,
      date: date!,
      changes: sortChanges([...changes.values()]),
    }));
}

/** The packages a change affects, as a line under it, e.g. `` `CSS` · `React` `` */
const packagesLine = (change: Change) =>
  change.packages
    .map((name) => `\`${PACKAGE_LABELS.get(name) ?? name}\``)
    .join(" · ");

/** A version as markdown, for the GitHub release and the release PR */
export function formatRelease(release: Release): string {
  const blocks = [`## ${release.version}`];
  for (const type of CHANGE_TYPES) {
    const changes = release.changes.filter((change) => change.type === type);
    if (changes.length === 0) continue;
    blocks.push(
      `### ${CHANGE_HEADINGS[type]}`,
      ...changes.map(
        (change) =>
          `- ${indentItem(change.markdown)}\n\n  ${packagesLine(change)}`,
      ),
    );
  }
  if (release.changes.length === 0) blocks.push(NO_CHANGES);
  return blocks.join("\n\n");
}

/** The first raw HTML in markdown, e.g. `<Button>` outside backticks. It isn't shown, so it fails */
function rawHtml(markdown: string): string | undefined {
  let found: string | undefined;
  const visit = (node: Nodes) => {
    if (node.type === "html") found ??= node.value;
    else if ("children" in node) node.children.forEach(visit);
  };
  visit(parseMarkdown(markdown));
  return found;
}
const HTML_PROBLEM = "is read as HTML. Write code in backticks.";

/** A `YYYY-MM-DD` date that exists, so not e.g. 2026-13-40 */
const isDate = (day: unknown) =>
  typeof day === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(day) &&
  !Number.isNaN(Date.parse(day)) &&
  new Date(day).toISOString().startsWith(day);

const RELEASE_KEYS = ["version", "date", "changes"];
const CHANGE_KEYS = ["type", "packages", "markdown"];

/**
 * Checks a version, since changelog.json can be edited by hand. A mistake fails here, before the
 * release, instead of showing up wrong in the GitHub release, which can't be edited afterwards.
 * The type is what it should be, not what it is, so every field is checked.
 */
const isText = (value: unknown) =>
  typeof value === "string" && value.trim() !== "";

function checkRelease(release: Release) {
  const { version, date, changes } = release;
  const fail: (problem: string) => never = (problem) => {
    throw new Error(`changelog.json, version ${version}: ${problem}`);
  };
  // e.g. `change` for `changes`, which would be ignored without a word
  const checkKeys = (object: object, keys: string[]) => {
    for (const key of Object.keys(object))
      if (!keys.includes(key)) fail(`${key} is not one of ${keys.join(", ")}`);
  };

  if (typeof version !== "string" || !/^\d+\.\d+\.\d+$/.test(version))
    fail("not an x.y.z version");
  checkKeys(release, RELEASE_KEYS);
  if (!isDate(date)) fail(`${date} is not a YYYY-MM-DD date`);
  if (!Array.isArray(changes)) fail("has no list of changes");
  for (const change of changes as unknown[]) {
    if (!change || typeof change !== "object")
      fail("a change is not an object");
    const { type, packages, markdown } = change as Change;
    checkKeys(change, CHANGE_KEYS);
    if (!CHANGE_TYPES.includes(type)) fail(`${type} is not a change type`);
    if (!isText(markdown)) fail("a change has no markdown");
    const html = rawHtml(markdown);
    if (html) fail(`${html} ${HTML_PROBLEM}`);
    if (!Array.isArray(packages) || packages.length === 0)
      fail("a change has no packages");
    for (const name of packages as unknown[]) {
      if (typeof name !== "string" || !PACKAGE_ORDER.includes(name))
        fail(`${String(name)} is not in CHANGELOG_PACKAGES`);
    }
    if (new Set(packages).size !== packages.length)
      fail("a change lists a package twice");
  }
}

/** Checks every version, and that they are newest first, each once */
export function checkChangelog(changelog: unknown): Changelog {
  const releases = (changelog as Changelog | null)?.releases;
  if (!Array.isArray(releases))
    throw new Error("changelog.json has no list of releases");
  let previous: string | undefined;
  for (const release of releases as unknown[]) {
    if (!release || typeof release !== "object")
      throw new Error("changelog.json has a release that is not an object");
    checkRelease(release as Release);
    const { version } = release as Release;
    if (previous && compareVersions(previous, version) <= 0)
      throw new Error(
        `changelog.json has ${version} after ${previous}, but the versions are newest first, each once`,
      );
    previous = version;
  }
  return changelog as Changelog;
}

/** The versions in `generated` that `stored` is missing, added to it, newest first */
export function addMissingReleases(
  stored: Release[],
  generated: Release[],
): Release[] {
  const versions = new Set(stored.map(({ version }) => version));
  return [
    ...stored,
    ...generated.filter(({ version }) => !versions.has(version)),
  ].toSorted((a, b) => compareVersions(b.version, a.version));
}

/**
 * Fails when CHANGELOG_PACKAGES lists a package twice, or differs from the packages released
 * together, the `fixed` group in .changeset/config.json, or the packages with a changelog. Found
 * in the PR that changes them, rather than at the next release.
 */
export function checkPackages(released: string[], withChangelog: string[]) {
  const twice = PACKAGE_ORDER.find(
    (name, i) => PACKAGE_ORDER.indexOf(name) !== i,
  );
  if (twice) throw new Error(`"${twice}" is in CHANGELOG_PACKAGES twice`);
  for (const name of [...released, ...withChangelog]) packageOrder(name);
  for (const name of PACKAGE_ORDER) {
    if (!released.includes(name))
      throw new Error(
        `${name} is in CHANGELOG_PACKAGES, but not in \`fixed\` in .changeset/config.json`,
      );
  }
}

/** Fails on HTML in a changeset, in the PR that adds it rather than when the release is prepared */
export function checkChangeset(file: string, text: string) {
  // Without the front matter
  const html = rawHtml(text.replace(/^---\n[\s\S]*?\n---\n/, ""));
  if (html) throw new Error(`${file}: ${html} ${HTML_PROBLEM}`);
}

/** The packages with a changelog, in packages/ */
async function readPackageChangelogs() {
  const pkgs: { name: string; markdown: string }[] = [];
  for await (const file of fs.glob("packages/*/CHANGELOG.md", { cwd: ROOT })) {
    const dir = path.join(ROOT, path.dirname(file));
    const { name } = JSON.parse(
      await fs.readFile(path.join(dir, "package.json"), "utf8"),
    ) as { name: string };
    pkgs.push({
      name,
      markdown: await fs.readFile(path.join(ROOT, file), "utf8"),
    });
  }
  return pkgs;
}

/** changelog.json, checked */
export async function readChangelog(): Promise<Changelog> {
  const text = await fs.readFile(CHANGELOG_JSON, "utf8");
  let changelog: unknown;
  try {
    changelog = JSON.parse(text);
  } catch (error) {
    // The error from JSON.parse does not name the file
    throw new Error(
      `changelog.json is not valid JSON: ${(error as Error).message}`,
      { cause: error },
    );
  }
  return checkChangelog(changelog);
}

/** A version from changelog.json as markdown, or undefined when it isn't there */
export async function readReleaseNotes(version: string) {
  const found = (await readChangelog()).releases.find(
    (release) => release.version === version,
  );
  return found && formatRelease(found);
}

async function check() {
  const { releases } = await readChangelog();
  // Every version can be shown in a GitHub release
  for (const release of releases) formatRelease(release);

  const { fixed } = JSON.parse(
    await fs.readFile(path.join(ROOT, ".changeset/config.json"), "utf8"),
  ) as { fixed: string[][] };
  const withChangelog = (await readPackageChangelogs()).map(({ name }) => name);
  checkPackages(fixed.flat(), withChangelog);

  for await (const file of fs.glob(".changeset/*.md", { cwd: ROOT })) {
    if (file.endsWith("README.md")) continue;
    checkChangeset(file, await fs.readFile(path.join(ROOT, file), "utf8"));
  }
  console.log(`changelog.json: ${releases.length} version(s) checked.`);
}

async function main() {
  const { values } = parseArgs({
    options: {
      all: { type: "boolean" },
      release: { type: "string" },
      check: { type: "boolean" },
    },
  });

  if (values.check) return check();

  if (values.release !== undefined) {
    const notes = await readReleaseNotes(values.release);
    if (!notes)
      throw new Error(`No version ${values.release} in changelog.json`);
    process.stdout.write(`${notes}\n`);
    return;
  }

  const generated = groupChangelogs(await readPackageChangelogs());
  // Fails rather than overwrite a broken file
  const stored = values.all ? [] : (await readChangelog()).releases;
  const changelog = checkChangelog({
    releases: addMissingReleases(stored, generated),
  });
  await fs.writeFile(
    CHANGELOG_JSON,
    `${JSON.stringify(changelog, null, 2)}\n`,
    "utf8",
  );
  console.log(
    `changelog.json: ${changelog.releases.length - stored.length} version(s) added, ${changelog.releases.length} in total.`,
  );
}

if (import.meta.url === pathToFileURL(process.argv[1]!).href) {
  await main();
}
