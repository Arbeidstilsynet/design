import { describe, expect, it } from "vitest";
import type { Release } from "./changelog-types";
import {
  addMissingReleases,
  checkChangelog,
  checkChangeset,
  checkPackages,
  checkVersions,
  formatRelease,
  groupChangelogs,
  parsePackageChangelog,
} from "./group-changelogs";

const CSS = "@arbeidstilsynet/design-css";
const REACT = "@arbeidstilsynet/design-react";

const PR = (n: number) =>
  `([#${n}](https://github.com/Arbeidstilsynet/design/pull/${n}))`;

const reactChangelog = `# ${REACT}

## 0.13.0

Released: 2026-12-03

### Minor Changes

- **Tabs**: Add a variant. ${PR(3)}

### Patch Changes

- Updated dependency \`@digdir/designsystemet-css\` to \`1.24.1\`. ${PR(1)}
  Updated dependency \`@digdir/designsystemet-react\` to \`1.24.1\`.

- **Button**: Fix focus. ${PR(2)}

## 0.12.4

Released: 2026-10-12

No changes in this release.

## 0.4.0

Released: 2025-12-09

### Patch Changes

- **Header**: First paired release. ${PR(4)}

## 0.3.10

Released: 2025-12-02

### Patch Changes

- **Header**: Released before the packages were paired. ${PR(5)}
`;

const cssChangelog = `# ${CSS}

## 0.13.0

Released: 2026-12-03

### Major Changes

- **Tabs**: Add a variant. ${PR(3)}

### Patch Changes

- Updated dependency \`@digdir/designsystemet-css\` to \`1.24.1\`. ${PR(1)}
  Updated dependency \`@digdir/designsystemet-react\` to \`1.24.1\`.

## 0.12.4

Released: 2026-10-12

No changes in this release.
`;

const release = (changes: Release["changes"]): Release => ({
  version: "1.0.0",
  date: "2026-12-03",
  changes,
});

describe("parsePackageChangelog", () => {
  it("reads the versions from 0.4.0, with their date and changes by type", () => {
    const versions = parsePackageChangelog(reactChangelog);

    expect(versions.map(({ version, date }) => [version, date])).toEqual([
      ["0.13.0", "2026-12-03"],
      ["0.12.4", "2026-10-12"],
      ["0.4.0", "2025-12-09"],
    ]);
    expect(versions[0]!.items.map(({ type }) => type)).toEqual([
      "minor",
      "patch",
      "patch",
    ]);
    expect(versions[1]!.items).toEqual([]);
  });

  it("leaves out pre-releases", () => {
    const versions = parsePackageChangelog(`## 1.0.0-next.1

Released: 2026-12-01

### Patch Changes

- Pre-release change
`);

    expect(versions).toEqual([]);
  });

  it("fails on a reference link, which would lose its definition", () => {
    expect(() =>
      parsePackageChangelog(`## 1.0.0

### Patch Changes

- See the [guide][guide].

[guide]: https://example.com
`),
    ).toThrow("1.0.0: [guide] is a reference link");
  });

  it("keeps the whole change when the file starts with a BOM", () => {
    const [version] = parsePackageChangelog(`\uFEFF${reactChangelog}`);

    expect(version!.items[0]!.markdown).toBe(
      `**Tabs**: Add a variant. ${PR(3)}`,
    );
  });
});

describe("groupChangelogs", () => {
  const releases = groupChangelogs([
    { name: REACT, markdown: reactChangelog },
    { name: CSS, markdown: cssChangelog },
  ]);

  it("lists a change both packages have once, under the biggest bump", () => {
    expect(releases[0]!.changes[0]).toEqual({
      type: "major",
      packages: [CSS, REACT],
      markdown: `**Tabs**: Add a variant. ${PR(3)}`,
    });
  });

  it("sorts by type, then by text, with dependency updates last", () => {
    expect(
      releases[0]!.changes.map(({ markdown }) => markdown.slice(0, 20)),
    ).toEqual([
      "**Tabs**: Add a vari",
      "**Button**: Fix focu",
      "Updated dependency `",
    ]);
    expect(releases[0]!.changes[2]!.packages).toEqual([CSS, REACT]);
  });

  it("keeps versions without changes and versions of one package", () => {
    expect(
      releases.map(({ version, date, changes }) => [
        version,
        date,
        changes.length,
      ]),
    ).toEqual([
      ["0.13.0", "2026-12-03", 3],
      ["0.12.4", "2026-10-12", 0],
      ["0.4.0", "2025-12-09", 1],
    ]);
  });

  it("fails on a version without a date", () => {
    expect(() =>
      groupChangelogs([
        { name: CSS, markdown: "## 1.0.0\n\n### Patch Changes\n\n- Fix\n" },
      ]),
    ).toThrow(`${CSS} 1.0.0 has no "Released: YYYY-MM-DD" line`);
  });

  it("fails when the packages release a version on different dates", () => {
    expect(() =>
      groupChangelogs([
        { name: CSS, markdown: "## 1.0.0\n\nReleased: 2026-12-01\n" },
        { name: REACT, markdown: "## 1.0.0\n\nReleased: 2026-12-02\n" },
      ]),
    ).toThrow("1.0.0 is released on both 2026-12-01 and 2026-12-02");
  });

  it("fails on a package that isn't in CHANGELOG_PACKAGES", () => {
    expect(() => groupChangelogs([{ name: "other", markdown: "" }])).toThrow(
      "other is not in CHANGELOG_PACKAGES",
    );
  });
});

describe("formatRelease", () => {
  it("lists the changes by type, each with its packages", () => {
    const [latest] = groupChangelogs([
      { name: REACT, markdown: reactChangelog },
      { name: CSS, markdown: cssChangelog },
    ]);

    expect(formatRelease(latest!)).toBe(`## 0.13.0

### Major Changes

- **Tabs**: Add a variant. ${PR(3)}

  \`CSS\` · \`React\`

### Patch Changes

- **Button**: Fix focus. ${PR(2)}

  \`React\`

- Updated dependency \`@digdir/designsystemet-css\` to \`1.24.1\`. ${PR(1)}
  Updated dependency \`@digdir/designsystemet-react\` to \`1.24.1\`.

  \`CSS\` · \`React\``);
  });

  it("says when a version has no changes", () => {
    expect(formatRelease(release([]))).toBe(
      "## 1.0.0\n\nNo changes in this release.",
    );
  });
});

const checkReleases = (releases: unknown[]) => () =>
  checkChangelog({ releases });

describe("checkChangelog", () => {
  const change: Release["changes"][number] = {
    type: "patch",
    packages: [CSS],
    markdown: "Fix",
  };

  it("accepts a valid changelog", () => {
    expect(checkReleases([release([change])])).not.toThrow();
  });

  it.each([
    ["an unknown key", { ...release([]), notes: "x" }, "notes is not one of"],
    [
      "a date that doesn't exist",
      { ...release([]), date: "2026-13-40" },
      "2026-13-40 is not a YYYY-MM-DD date",
    ],
    [
      "an unknown package",
      release([{ ...change, packages: ["other"] }]),
      '"other" is not in CHANGELOG_PACKAGES',
    ],
    [
      "a package listed twice",
      release([{ ...change, packages: [CSS, CSS] }]),
      "a change lists a package twice",
    ],
    [
      "an unknown change type",
      { ...release([]), changes: [{ ...change, type: "huge" }] },
      "huge is not a change type",
    ],
    [
      "HTML outside backticks",
      release([{ ...change, markdown: "Fix <Button>" }]),
      "<Button> is read as HTML",
    ],
  ])("fails on %s", (_, invalid, message) => {
    expect(checkReleases([invalid])).toThrow(message);
  });

  it("fails when the versions aren't newest first", () => {
    expect(
      checkReleases([release([]), { ...release([]), version: "1.1.0" }]),
    ).toThrow("has 1.1.0 after 1.0.0");
  });
});

describe("addMissingReleases", () => {
  it("adds new versions and keeps the stored ones as they are", () => {
    const edited = { ...release([]), date: "2026-01-01" };
    const generated = [
      { ...release([]), version: "1.1.0" },
      release([{ type: "patch", packages: [CSS], markdown: "Generated" }]),
    ];

    expect(addMissingReleases([edited], generated)).toEqual([
      generated[0],
      edited,
    ]);
  });
});

describe("checkPackages", () => {
  it("accepts the packages released together", () => {
    expect(() => checkPackages([[CSS, REACT]], [CSS, REACT])).not.toThrow();
  });

  it("fails when the packages aren't in one fixed group", () => {
    expect(() => checkPackages([[CSS], [REACT]], [CSS, REACT])).toThrow(
      "are not in one `fixed` group",
    );
  });

  it("fails on a listed package without a changelog", () => {
    expect(() => checkPackages([[CSS, REACT]], [CSS])).toThrow(
      `${REACT} has no CHANGELOG.md`,
    );
  });

  it("fails on a package with a changelog that isn't listed", () => {
    expect(() => checkPackages([[CSS, REACT]], [CSS, REACT, "other"])).toThrow(
      "other is not in CHANGELOG_PACKAGES",
    );
  });
});

describe("checkVersions", () => {
  const generated = [release([]), { ...release([]), version: "0.9.0" }];

  it("accepts the versions in the package changelogs, edited or not", () => {
    const edited = [{ ...generated[0]!, changes: [] }, generated[1]!];
    expect(() => checkVersions(edited, generated)).not.toThrow();
  });

  it("fails on a missing version", () => {
    expect(() => checkVersions([generated[1]!], generated)).toThrow(
      "changelog.json has no version 1.0.0",
    );
  });

  it("fails on a version that isn't released", () => {
    const extra = { ...release([]), version: "1.1.0" };
    expect(() => checkVersions([extra, ...generated], generated)).toThrow(
      "changelog.json has 1.1.0, which is not in the package changelogs",
    );
  });

  it("fails on a different date", () => {
    const moved = { ...generated[0]!, date: "2026-12-04" };
    expect(() => checkVersions([moved, generated[1]!], generated)).toThrow(
      "changelog.json has 1.0.0 on 2026-12-04",
    );
  });
});

const changeset = (text: string) => `---\n"${CSS}": patch\n---\n\n${text}\n`;

describe("checkChangeset", () => {
  it("fails on HTML outside backticks, but not in the front matter", () => {
    expect(() =>
      checkChangeset("a.md", changeset("**Button**: Fix `<button>`")),
    ).not.toThrow();
    expect(() =>
      checkChangeset("a.md", changeset("**Button**: Fix <button>")),
    ).toThrow("a.md: <button> is read as HTML");
  });

  it("fails on a link definition", () => {
    expect(() =>
      checkChangeset(
        "a.md",
        changeset("**Button**: See [the guide][guide].\n\n[guide]: https://x"),
      ),
    ).toThrow("a.md: [guide] is a reference link");
  });
});
