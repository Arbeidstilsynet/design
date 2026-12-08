# Release

We currently use [Changesets](https://github.com/changesets/changesets) and [Changeset Release Action](https://github.com/changesets/action) for tracking changes, generating changelogs, and publishing releases. [Changeset bot](https://github.com/apps/changeset-bot) notifies in PR if you forgot to add a changeset.

## Release process

- Create a feature branch and commit your changes. Run `pnpm changeset` in the root of the repo to add a new changeset.

- Merge the PR after checks pass.

- The merge deploys the current `main` branch Storybook to
  [gnist.dev.arbeidstilsynet.no](https://gnist.dev.arbeidstilsynet.no). Its
  `Changelog` page shows the changes of the next version as unreleased.

- [Changeset Release Action](https://github.com/changesets/action) should notice the changesets (inside `.changeset/`) and generate or update a PR with bumped version and changelog. The PR description shows the new version from the [unified changelog](#unified-changelog).

- Approve and merge the changesets versioning PR.

- [Changeset Release Action](https://github.com/changesets/action) will now publish the new package version to [NPM](https://www.npmjs.com/org/arbeidstilsynet). The workflow then creates one [GitHub release](https://github.com/Arbeidstilsynet/design/releases) `vX.Y.Z` with its tag for both packages, with the notes from the unified changelog. A rerun doesn't
  create it, since the packages are already published. If it fails, create the
  release by hand at the release commit, with the tag `vX.Y.Z` and the notes
  from `pnpm exec tsx scripts/group-changelogs.ts --release X.Y.Z`. The Slack
  notification and the Storybook deploy are then skipped until the next
  release.

- After packages are published, Storybook is deployed to
  [gnist.arbeidstilsynet.no](https://gnist.arbeidstilsynet.no), so production
  Storybook tracks the latest published package versions.

- For initial bootstrap or break-glass deploys, run the manual
  `Deploy Storybook prod (manual)` workflow from `main`. The normal production
  Storybook deploy should still happen through package publishing.

- To share an ad hoc Storybook from a feature branch, run the manual
  `Deploy Storybook ad hoc to Nais` workflow from that branch. It deploys a
  separate dev-cluster app to
  [gnist-demo.dev.arbeidstilsynet.no](https://gnist-demo.dev.arbeidstilsynet.no)
  with a 24-hour TTL, and fails if run from `main`.

- Verify that new version is available in [NPM](https://www.npmjs.com/org/arbeidstilsynet) and on [GitHub releases](https://github.com/Arbeidstilsynet/design/releases)

## Unified changelog

`design-css` and `design-react` are released together, with the same version.
[changelog.json](./changelog.json) lists each version from 0.4.0 once, with
each change once and the packages it affects. The Storybook `Changelog` page,
the release PR and the GitHub release show it.

- The `version` script adds the new version to it with
  [group-changelogs.ts](./scripts/group-changelogs.ts), from the package
  changelogs that Changesets writes. A change with the same text in both is
  listed once.
- Versions already in it are kept, so you can edit released versions by hand
  in a PR to `main`, e.g. to merge two changes. The release PR is rebuilt from
  `main` on every push, so edit the changesets instead to change the next
  version.
- CI runs `pnpm changelog:check`, which checks it, that it has the versions in
  the package changelogs, and that every version can be shown. GitHub releases are immutable, so a mistake fails the PR instead of
  showing up in a release that can't be fixed.
- The `Changelog` page shows versions newer than the committed
  `packages/css/package.json` as unreleased. Without git, as in the Docker
  build, it uses the file instead. The dev Storybook deploy runs the `version`
  script and keeps only its changelog.json, so it shows the next version as
  the release will. If the script fails, it shows the released versions. To
  preview locally, run `GITHUB_TOKEN=$(gh auth token) pnpm run version`,
  reload Storybook, and undo with `git restore .` afterwards.
- The package changelogs, `packages/*/CHANGELOG.md`, are kept complete. The
  versions before 0.4.0 are only there, since the packages released the same
  version numbers on different dates.

## Storybook deployment configuration

All Storybook deploys use the reusable
[Nais workflow](./.github/workflows/deploy-storybook-nais.yml), which installs
the Nais CLI with `nais/setup` and deploys with `nais apply --wait`. The newly
built container image is supplied through `--set spec.image`. Its job inherits
the caller's permissions; the dev caller also grants `pull-requests: read` for
`unreleased-changes`, which finds the PRs of the unreleased changes.

The shared [application manifest](./.nais/storybook.yml) is merged with a
plain YAML mixin selected by the caller:

- [Development](./.nais/storybook.dev.yml) and
  [production](./.nais/storybook.prod.yml) set the ingress for their Nais
  environment.
- [Demo](./.nais/storybook.demo.yml) overrides the app name and ingress and
  sets the 24-hour TTL. It deploys to the `dev` environment, so its mixin is
  passed explicitly rather than selected by environment name.

Mixins replace the previous Handlebars variables files. Lists are appended
during merging, so environment-specific ingresses belong only in the mixins.
CI validates the merged manifest for each mixin.

![Release process diagram](./docs/diagrams/release.svg)
