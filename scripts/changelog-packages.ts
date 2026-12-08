/**
 * The packages in changelog.json, in the order they are listed under a change. group-changelogs.ts
 * fails on a package that is missing here, and Storybook shows each as a tag with its color.
 */
export const CHANGELOG_PACKAGES = [
  {
    packageName: "@arbeidstilsynet/design-css",
    label: "CSS",
    color: "blaa",
  },
  {
    packageName: "@arbeidstilsynet/design-react",
    label: "React",
    color: "korall",
  },
] as const;
