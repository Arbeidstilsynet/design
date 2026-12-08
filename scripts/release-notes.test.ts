import { describe, expect, it } from "vitest";
import { releaseArgs, releasePrBody, releaseVersion } from "./release-notes";

const pkg = (version: string) => JSON.stringify({ version });

describe("releaseVersion", () => {
  it("returns the version the packages share", () => {
    expect(releaseVersion([pkg("1.2.3"), pkg("1.2.3")])).toBe("1.2.3");
  });

  it("fails when the packages have different versions", () => {
    expect(() => releaseVersion([pkg("1.2.3"), pkg("1.2.4")])).toThrow(
      "different versions, 1.2.3, 1.2.4",
    );
  });
});

describe("releasePrBody", () => {
  const body = `This PR was opened by the Changesets release GitHub action.

# Releases

## @arbeidstilsynet/design-css@1.0.0

### Patch Changes

- Fix
`;

  it("keeps the intro and replaces the changes per package", () => {
    expect(releasePrBody(body, "## 1.0.0\n\n- Fix", "files")).toBe(
      `This PR was opened by the Changesets release GitHub action.

# Releases

## 1.0.0

- Fix
`,
    );
  });

  it("links to the files when the notes are too long for a PR body", () => {
    const result = releasePrBody(body, "x".repeat(60_001), "https://files");

    expect(result).toContain("[Files changed](https://files)");
    expect(result.length).toBeLessThan(1000);
  });
});

describe("releaseArgs", () => {
  it("creates the release vX.Y.Z at the commit, with the notes from stdin", () => {
    expect(releaseArgs("org/repo", "1.2.3", "abc")).toEqual([
      "release",
      "create",
      "v1.2.3",
      "--repo",
      "org/repo",
      "--title",
      "v1.2.3",
      "--notes-file",
      "-",
      "--target",
      "abc",
    ]);
  });
});
