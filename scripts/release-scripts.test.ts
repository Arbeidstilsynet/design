/**
 * Runs group-changelogs.ts and release-notes.ts as the Release workflow does, in a folder with
 * package changelogs, and a fake gh that records its calls.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const TSX = path.join(import.meta.dirname, "../node_modules/.bin/tsx");
const CSS = "@arbeidstilsynet/design-css";
const REACT = "@arbeidstilsynet/design-react";

// Answers GETs from responses.json, and like gh, fails with "(HTTP 404)" on stderr otherwise
const FAKE_GH = `#!/usr/bin/env node
const fs = require("node:fs");
const dir = process.env.FAKE_GH_DIR;
const args = process.argv.slice(2);
const method = args[args.indexOf("--method") + 1];
const route = method + " " + args.at(-1);
const input = args.includes("--input") ? JSON.parse(fs.readFileSync(0, "utf8")) : undefined;
fs.appendFileSync(dir + "/calls.jsonl", JSON.stringify({ route, input }) + "\\n");
const responses = JSON.parse(fs.readFileSync(dir + "/responses.json", "utf8"));
if (route in responses) process.stdout.write(JSON.stringify(responses[route]));
else if (method === "GET") {
  process.stderr.write("gh: Not Found (HTTP 404)\\n");
  process.exit(1);
} else process.stdout.write("{}");
`;

const REPO = "repos/Arbeidstilsynet/design";

const packageChangelog = (name: string, newChange: string) => `# ${name}

## 1.1.0

Released: 2026-12-08

### Minor Changes

- ${newChange}

- **Tabs**: Add a variant.

## 1.0.0

Released: 2026-11-01

### Patch Changes

- **Button**: Fix focus.
`;

let dir: string;

const write = (file: string, content: string) => {
  fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
  fs.writeFileSync(path.join(dir, file), content);
};
const read = (file: string) => fs.readFileSync(path.join(dir, file), "utf8");

/** Runs a script like the workflow, and returns its output, or its error output when it fails */
function run(script: string, args: string[], env: Record<string, string> = {}) {
  try {
    const stdout = execFileSync(
      TSX,
      [path.join(import.meta.dirname, script), ...args],
      {
        cwd: dir,
        encoding: "utf8",
        stdio: "pipe",
        env: {
          ...process.env,
          PATH: `${path.join(dir, "bin")}${path.delimiter}${process.env.PATH}`,
          FAKE_GH_DIR: dir,
          GITHUB_REPOSITORY: "Arbeidstilsynet/design",
          GITHUB_SHA: "abc123",
          GITHUB_OUTPUT: path.join(dir, "github-output"),
          PUBLISHED: "false",
          PREVIOUS_VERSION: "1.0.0",
          ...env,
        },
      },
    );
    return { ok: true, output: stdout };
  } catch (error) {
    const { stderr = "" } = error as { stderr?: string };
    return { ok: false, output: stderr };
  }
}

const ghCalls = () =>
  read("calls.jsonl")
    .split("\n")
    .filter(Boolean)
    .map(
      (line) =>
        JSON.parse(line) as { route: string; input?: Record<string, unknown> },
    );

/** Like the version script on the release branch, after changesets wrote 1.1.0 */
const groupChangelogs = () => run("group-changelogs.ts", []);

beforeEach(() => {
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "release-scripts-"));
  write("bin/gh", FAKE_GH);
  fs.chmodSync(path.join(dir, "bin/gh"), 0o755);
  write("calls.jsonl", "");
  write("responses.json", "{}");
  write("github-output", "");
  write(".changeset/config.json", JSON.stringify({ fixed: [[CSS, REACT]] }));
  for (const [folder, name, change] of [
    ["css", CSS, "**Theme**: Ship the theme."],
    ["react", REACT, "**Header**: Add a slot."],
  ] as const) {
    write(
      `packages/${folder}/package.json`,
      JSON.stringify({ name, version: "1.1.0" }),
    );
    write(`packages/${folder}/CHANGELOG.md`, packageChangelog(name, change));
  }
  // 1.0.0 was released before, and edited by hand since
  write(
    "changelog.json",
    JSON.stringify({
      releases: [
        {
          version: "1.0.0",
          date: "2026-11-01",
          changes: [
            {
              type: "patch",
              markdown: "**Button**: Fix the focus ring.",
              packages: [CSS, REACT],
            },
          ],
        },
      ],
    }),
  );
});

afterEach(() => {
  fs.rmSync(dir, { recursive: true, force: true });
});

describe("group-changelogs.ts", () => {
  it("adds the new version once per change, keeping edits, and passes --check", () => {
    expect(groupChangelogs()).toMatchObject({ ok: true });

    const { releases } = JSON.parse(read("changelog.json")) as {
      releases: { version: string; changes: { packages: string[] }[] }[];
    };
    expect(releases.map(({ version }) => version)).toEqual(["1.1.0", "1.0.0"]);
    expect(releases[0]!.changes.map(({ packages }) => packages)).toEqual([
      [REACT],
      [CSS, REACT],
      [CSS],
    ]);
    expect(read("changelog.json")).toContain("Fix the focus ring.");
    expect(run("group-changelogs.ts", ["--check"])).toMatchObject({
      ok: true,
    });
  });

  it("fails --check when changelog.json misses the new version", () => {
    expect(run("group-changelogs.ts", ["--check"])).toMatchObject({
      ok: false,
      output: expect.stringContaining(
        "changelog.json has no version 1.1.0",
      ) as string,
    });
  });

  it("prints a version's release notes", () => {
    groupChangelogs();

    const { output } = run("group-changelogs.ts", ["--release", "1.1.0"]);

    expect(output).toMatch(
      /^## 1\.1\.0\n\n### Minor Changes\n\n- \*\*Header\*\*/,
    );
    expect(output).toContain("`CSS` · `React`");
  });
});

describe("release-notes.ts release", () => {
  beforeEach(() => {
    groupChangelogs();
  });

  it("creates the release at the commit with the notes, when the commit changes the version", () => {
    expect(run("release-notes.ts", ["release"])).toMatchObject({ ok: true });

    const notes = run("group-changelogs.ts", ["--release", "1.1.0"]).output;
    expect(ghCalls()).toEqual([
      { route: `GET ${REPO}/releases/tags/v1.1.0` },
      { route: `GET ${REPO}/git/ref/tags/v1.1.0` },
      {
        route: `POST ${REPO}/releases`,
        input: {
          name: "v1.1.0",
          tag_name: "v1.1.0",
          target_commitish: "abc123",
          body: notes.trimEnd(),
        },
      },
    ]);
    expect(read("github-output")).toBe("released=true\n");
  });

  it("creates the release when a later commit publishes the version", () => {
    run("release-notes.ts", ["release"], {
      PREVIOUS_VERSION: "1.1.0",
      PUBLISHED: "true",
    });

    expect(ghCalls().at(-1)?.route).toBe(`POST ${REPO}/releases`);
  });

  it("leaves an existing release on a rerun", () => {
    write(
      "responses.json",
      JSON.stringify({ [`GET ${REPO}/releases/tags/v1.1.0`]: { id: 1 } }),
    );

    expect(run("release-notes.ts", ["release"])).toMatchObject({ ok: true });
    expect(ghCalls()).toHaveLength(1);
    expect(read("github-output")).toBe("released=true\n");
  });

  it("does nothing on a later commit that doesn't publish", () => {
    expect(
      run("release-notes.ts", ["release"], { PREVIOUS_VERSION: "1.1.0" }),
    ).toMatchObject({ ok: true });
    expect(ghCalls()).toEqual([]);
    expect(read("github-output")).toBe("");
  });

  it("creates the release for a tag already at the commit", () => {
    write(
      "responses.json",
      JSON.stringify({
        [`GET ${REPO}/git/ref/tags/v1.1.0`]: { object: { sha: "abc123" } },
      }),
    );

    expect(run("release-notes.ts", ["release"])).toMatchObject({ ok: true });
    expect(ghCalls().at(-1)?.route).toBe(`POST ${REPO}/releases`);
  });

  it("fails without creating a release when the tag is at another commit", () => {
    write(
      "responses.json",
      JSON.stringify({
        [`GET ${REPO}/git/ref/tags/v1.1.0`]: { object: { sha: "def456" } },
      }),
    );

    expect(run("release-notes.ts", ["release"])).toMatchObject({
      ok: false,
      output: expect.stringContaining(
        "The tag v1.1.0 is at def456, not at abc123",
      ) as string,
    });
    expect(ghCalls().map(({ route }) => route)).not.toContain(
      `POST ${REPO}/releases`,
    );
  });
});

describe("release-notes.ts pr-body", () => {
  it("replaces the changes per package in the release PR with the notes", () => {
    groupChangelogs();
    write(
      "responses.json",
      JSON.stringify({
        [`GET ${REPO}/pulls/7`]: {
          body: "Intro from changesets\n\n# Releases\n\n## @arbeidstilsynet/design-css@1.1.0\n\n- old",
        },
      }),
    );

    expect(
      run("release-notes.ts", ["pr-body"], { PR_NUMBER: "7" }),
    ).toMatchObject({ ok: true });

    const patch = ghCalls().at(-1)!;
    expect(patch.route).toBe(`PATCH ${REPO}/pulls/7`);
    expect(patch.input?.body).toMatch(
      /^Intro from changesets\n\n# Releases\n\n## 1\.1\.0\n/,
    );
    expect(patch.input?.body).not.toContain("design-css@1.1.0");
  });
});
