/** The shape of changelog.json. group-changelogs.ts writes and checks it, and Storybook shows it. */

/** The types of change, biggest first, with the headings Changesets writes */
export const CHANGE_HEADINGS = {
  major: "Major Changes",
  minor: "Minor Changes",
  patch: "Patch Changes",
} as const;

/** What the GitHub release, the release PR and Storybook say for a version without changes */
export const NO_CHANGES = "No changes in this release.";

export type ChangeType = keyof typeof CHANGE_HEADINGS;

export interface Change {
  type: ChangeType;
  /** Package names, e.g. `@arbeidstilsynet/design-css`, see changelog-packages.ts */
  packages: string[];
  markdown: string;
}

export interface Release {
  version: string;
  /** The release date as `YYYY-MM-DD`, from the `Released:` line in the package changelogs */
  date: string;
  changes: Change[];
}

/** Newest version first */
export interface Changelog {
  releases: Release[];
}
