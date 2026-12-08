import { describe, expect, it } from "vitest";
import {
  createRelease,
  type GitHubApi,
  releasePrBody,
  releasesVersion,
  releaseVersion,
} from "./release-notes";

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

/** A fake API with the given GET responses, which records the requests */
const fakeApi = (responses: Record<string, unknown>) => {
  const requests: unknown[][] = [];
  const api: GitHubApi = async (method, path, body) => {
    requests.push(body ? [method, path, body] : [method, path]);
    return method === "GET" ? responses[path] : {};
  };
  return { api, requests };
};

describe("createRelease", () => {
  it("creates the release vX.Y.Z and its tag at the commit, with the notes", async () => {
    const { api, requests } = fakeApi({});

    expect(await createRelease(api, "1.2.3", "abc", "## 1.2.3")).toBe(
      "created",
    );
    expect(requests.at(-1)).toEqual([
      "POST",
      "releases",
      {
        name: "v1.2.3",
        tag_name: "v1.2.3",
        target_commitish: "abc",
        body: "## 1.2.3",
      },
    ]);
  });

  it("creates the release for a tag at the commit", async () => {
    const { api } = fakeApi({
      "git/ref/tags/v1.2.3": { object: { sha: "abc" } },
    });

    expect(await createRelease(api, "1.2.3", "abc", "notes")).toBe("created");
  });

  it("leaves an existing release, so a rerun succeeds", async () => {
    const { api, requests } = fakeApi({ "releases/tags/v1.2.3": { id: 1 } });

    expect(await createRelease(api, "1.2.3", "abc", "notes")).toBe("exists");
    expect(requests).toEqual([["GET", "releases/tags/v1.2.3"]]);
  });

  it("fails on a tag at another commit", async () => {
    const { api, requests } = fakeApi({
      "git/ref/tags/v1.2.3": { object: { sha: "def" } },
    });

    await expect(createRelease(api, "1.2.3", "abc", "notes")).rejects.toThrow(
      "The tag v1.2.3 is at def, not at abc",
    );
    expect(requests.map(([method]) => method)).not.toContain("POST");
  });
});

describe("releasesVersion", () => {
  it("releases a version the commit changes, e.g. on a rerun", () => {
    expect(releasesVersion("1.1.0", "1.0.0", false)).toBe(true);
  });

  it("releases a version published after the commit that changed it", () => {
    expect(releasesVersion("1.1.0", "1.1.0", true)).toBe(true);
  });

  it("doesn't release on later commits", () => {
    expect(releasesVersion("1.1.0", "1.1.0", false)).toBe(false);
  });
});
