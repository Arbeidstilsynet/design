# Copilot Instructions

This is **Gnist** — the Norwegian Labour Inspection Authority's (Arbeidstilsynet) design system, built on top of [Designsystemet](https://www.designsystemet.no) from Digdir.

## Commands

```bash
pnpm i                    # Install dependencies
pnpm dev                  # Run Storybook locally
pnpm build                # Build all packages
pnpm build:react          # Build only the React package
pnpm test                 # Run all tests
pnpm test:consumer        # Pack the packages and typecheck/build/SSR tests/consumer with them
pnpm --filter @arbeidstilsynet/design-react test  # Tests for one package
pnpm vitest run packages/react/src/components/header  # Run tests for a single component
pnpm typecheck            # Type-check all packages
pnpm changelog:check      # Check changelog.json and the changesets
pnpm lint                 # Lint with oxlint
pnpm format               # Format with oxfmt
pnpm format:check         # Check formatting
pnpm changeset            # Add a changeset for release tracking
```

## Architecture

The repo is a **pnpm workspace monorepo** with two publishable packages and a Storybook app:

- **`packages/react`** — React components (`@arbeidstilsynet/design-react`). Re-exports all components from `@digdir/designsystemet-react` plus custom components (Header, FilePicker, LightDarkImage, Logo).
- **`packages/css`** — CSS for custom components (`@arbeidstilsynet/design-css`). Uses PostCSS with nesting. CSS is organized in layers: `at.overrides` for Digdir overrides, `at.components` for custom components. Also ships the theme (`@arbeidstilsynet/design-css/theme.css`), generated into `packages/css/theme/` from Figma design tokens via `pnpm tokens:build`. See `docs/adr/adr-0008-theme-i-css-pakken.md`.
- **`apps/storybook`** — Storybook documentation site. Every merge to `main`
  deploys Storybook to gnist.dev.arbeidstilsynet.no; when Changesets publishes
  packages, the same `main` branch Storybook is deployed to
  gnist.arbeidstilsynet.no.

The `design-react` and `design-css` packages are version-locked together via Changesets `fixed` config.

## Key conventions

### Component structure (packages/react)

Components use the **compound component pattern** with `Object.assign`:

```
packages/react/src/components/<name>/
├── <name>.tsx           # Main component
├── <name>Context.tsx    # Context for compound sub-components
├── <name>*.tsx          # Sub-components (e.g., headerMenu.tsx)
├── index.tsx            # Barrel with Object.assign compound export
├── <name>.test.tsx      # Tests (vitest + testing-library + happy-dom)
├── <name>.stories.tsx   # Storybook stories
└── <name>.mdx           # Storybook documentation
```

New components must be:

1. Added to `packages/react/src/components/index.ts` as an export
2. Given corresponding CSS in `packages/css/src/<name>.css`
3. Imported in `packages/css/src/index.css` inside the appropriate layer

### Digdir re-exports (packages/react/src/digdir.ts)

Components from `@digdir/designsystemet-react` are re-exported with **named exports** (not `export *`) to support React Server Components. When adding a new Digdir component, add a named export here.

Their Storybook docs and stories are adapted copies of designsystemet.no; change them with the `sync-designsystemet` skill (`.agents/skills/sync-designsystemet/SKILL.md`).

### Props pattern

Custom components extend `DefaultProps<TRef>` which provides `ref`, `data-size`, and `data-color` props consistent with Designsystemet conventions.

### CSS conventions (packages/css)

- Use CSS nesting (PostCSS handles transpilation)
- Class names are prefixed with `at-` (e.g., `.at-header`, `.at-filepicker`)
- Don't use CSS modules for component styling; see
  `docs/adr/adr-0007-ikke-css-modules.md`
- Like Designsystemet, only a component's root element gets a class. Nest all
  styles under it. Target parts by structure, element or ARIA first (e.g.
  `& > li`, `& > div`, `[aria-current]`). Only when structure can't
  identify a part, such as content placed in consumer elements, mark it with
  `data-<component>="<part>"` (e.g. `[data-header="logo"]`, like Digdir's
  `data-field="description"`). Express state with `data-*` or ARIA
  attributes, not modifier classes.
- Use Designsystemet CSS custom properties (`--ds-*`) for tokens
- Add container queries for responsive behavior
- **Overrides**: Before adding or changing a Digdir CSS or React override, read
  `apps/storybook/stories/Overrides.mdx` for the strategy and current inventory.

### Color system (Designsystemet)

Designsystemet uses **contextual semantic color tokens**. Generic tokens like `--ds-color-text-default` or `--ds-color-base-hover` resolve to different values based on the current `data-color` attribute on the element or its ancestors.

- By default (`:root`, `[data-color="accent"]`), generic tokens map to accent palette values (e.g., `--ds-color-text-default` → `--ds-color-accent-text-default`).
- When `data-color="neutral"` is set, the same generic tokens map to neutral palette values (e.g., `--ds-color-text-default` → `--ds-color-neutral-text-default`).
- This applies to all color palettes: accent, neutral, danger, success, info, warning, and any custom ones.

**When writing CSS overrides for Digdir components, prefer the generic semantic tokens** (`--ds-color-text-default`, `--ds-color-base-hover`, etc.) over palette-specific tokens (`--ds-color-accent-text-default`, `--ds-color-neutral-text-default`). The generic tokens automatically adapt to the current color context, so a single override rule works for all color variants.

Note: Figma designs may refer to colors as "main" — this corresponds to the "accent" palette / default color context in code.

### Testing

- Framework: Vitest with happy-dom environment
- Assertions: `@testing-library/jest-dom`
- Rendering: `@testing-library/react` + `@testing-library/user-event`
- Tests are co-located with components
- `tests/consumer` is an app outside the workspace that installs the packed
  packages with npm, like a consumer. Its typecheck runs separate TypeScript
  programs, because Vite's client types declare every `*.css` import and theme
  types apply to the whole program. It also renders the app with
  `renderToString` in Node to catch runtime errors such as a duplicated React.
  CI runs it with `pnpm test:consumer`.

### Chromatic visual tests

- Snapshots are globally disabled and explicitly enabled per selected story.
- Every visual Designsystemet component has one combined `Snapshots` story in
  `<Name>.chromatic.stories.tsx` that stacks all its stories
  (`createSingleStory`). An override adds one Gnist matrix story; don't add
  more. Select Gnist stories explicitly and prefer visual-matrix stories for
  static variants.
- Selected interactive stories must use deterministic `play` functions that
  expose the meaningful state; play failures must not be bypassed.
- Active modes are light and dark at desktop width. Mobile modes are defined
  but intentionally inactive.
- Keep a full build at or below the documented 200-snapshot operating budget.
- Upstream stories, their plays and Chromatic files are kept current with the
  `sync-designsystemet` skill. See `apps/storybook/README.md` for the complete
  policy.
- Real Chromatic builds run only for the Changesets release PR after approval
  of the `chromatic-release` environment, or by protected manual dispatch.
  Ordinary same-repository PRs use Chromatic's skip mode.

### Linting & formatting

- **Linter**: oxlint (not ESLint) — config at `.oxlintrc.jsonc`. The `packages/react` package extends the root config with React, JSX-a11y, and Storybook plugins.
- **Formatter**: oxfmt — config at `.oxfmtrc.json` (80 char width).

### Releases

Use [Changesets](https://github.com/changesets/changesets). Run `pnpm changeset` after making changes to generate a changeset file. CI handles versioning and publishing to npm.

The `version` script also adds the new version to `changelog.json`, the unified changelog for both packages that Storybook, the release PR and the GitHub release `vX.Y.Z` show. `pnpm changelog:check` validates it and the changesets. See `RELEASE.md`.

Start a changeset description with the names of the components it changes in
bold, e.g. `**FilePicker**: Include the visible remove button label in its
accessible name.` or `**Button**, **Link**, **Chip**: Remove style overrides,
now uses the Designsystemet styles.` Changes that don't apply to specific
components have no prefix. Don't add issue references such as "Fixes #123";
the changelog links to the PR.

### Pull requests

PR titles must follow [Conventional Commits](https://www.conventionalcommits.org): `type(scope): description` (e.g. `fix(FilePicker): restyle dropzone to updated Gnist design`). Common types: `feat`, `fix`, `docs`, `refactor`, `chore`.

For component changes, the scope is the PascalCase component name,
comma-separated for several (e.g. `fix(Button, Chip, Link)`). Other changes use
a lowercase area as the scope, e.g. `tokens` for theme and design token changes,
`css` or `deps`.

Note: `gh pr edit --title` can fail with a "Projects (classic) is being deprecated" GraphQL error. If that happens, set the title via the REST API instead: `gh api -X PATCH repos/Arbeidstilsynet/design/pulls/<n> -f title="..."`.

### Design tokens

Tokens are managed in Figma via Tokens Studio plugin and synced to the `design-tokens/` directory. Run `pnpm tokens:build` to regenerate the theme CSS and type declarations in `packages/css/theme/` (configured by `output` in `designsystemet.config.json`). Don't edit those files by hand. See `docs/TOKENS.md` for full workflow.

The Storybook UI theme (sidebar, toolbar, docs pages) in `apps/storybook/.storybook/theme.ts` reads `--ds-color-*` values from the theme CSS at runtime, so changed token values apply automatically. If a token it uses is renamed or removed, update `theme.ts`; Storybook fails to load with `Storybook theme: missing --ds-color-…` until then.

## Agent skills

### Issue tracker

GitHub Issues for `Arbeidstilsynet/design`, via the `gh` CLI. Note: many issues are Figma-driven and managed by designers until they are dev-ready. See `docs/agents/issue-tracker.md`.

### Triage labels

Default five-role vocabulary; the `triage` skill is optional here since incoming work is largely designer-managed. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context — `docs/adr/` at the repo root (no `CONTEXT.md` yet). See `docs/agents/domain.md`.
