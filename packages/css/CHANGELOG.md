# @arbeidstilsynet/design-css

## 0.14.2

Released: 2026-12-19

No changes in this release.

## 0.14.1

Released: 2026-12-11

### Patch Changes

- **Theme**: In light mode, `accent` `base-hover` (`#09695F`) and `base-active` (`#095D55`) are lighter, so hover and press on primary Buttons and Chips feel smoother. ([#1574](https://github.com/Arbeidstilsynet/design/pull/1574))

## 0.14.0

Released: 2026-12-09

### Minor Changes

- **EnvironmentBanner**: New component 🎉 Shows the current environment, e.g. "Testmiljø", in a banner above `Header`. ([#1553](https://github.com/Arbeidstilsynet/design/pull/1553))

- **Button**, **Link**, **Chip**: Remove style overrides, now uses the Designsystemet styles. ([#1531](https://github.com/Arbeidstilsynet/design/pull/1531))

- **Header**: ⚠️ Breaking: The `at-header__*` classes are removed. Only the root keeps a class (`at-header`). Instead of targeting `.at-header__container`, style the root through `className`. Parts use `data-header="title|logo|illustration|navbar|menu|menu-row|menu-icon|menu-badge|mobile"`, and `Header.MenuBadge` replaces its `color` prop with `data-color`. ([#1557](https://github.com/Arbeidstilsynet/design/pull/1557))

  **FilePicker**: ⚠️ Breaking: The `at-filepicker-*`, `is-drag` and `has-error` classes are removed. Only the root keeps a class (`at-filepicker`). To target parts, use `data-filepicker="dropzone|files|errors"`. The dropzone button has `data-dragging` while a file is dragged over it and `data-error` when there are errors.

  **Steps**: ⚠️ Breaking: The `at-steps__*` classes are removed. Only the root keeps a class (`at-steps`). Each step is `.at-steps > li` and keeps its `data-state`. Other parts use `data-steps="mark|title|description|details"`.

- **Theme**: Importing `@arbeidstilsynet/design-css/theme.css` in TypeScript now narrows `Color` to the theme's colors, so `data-color` suggests them. `data-color` on Gnist components also suggests the severity colors and still accepts any string, like on Designsystemet's components. `@arbeidstilsynet/design-react` now also exports the `SeverityColors` type. ([#1562](https://github.com/Arbeidstilsynet/design/pull/1562))

- **Theme**: The theme from `@arbeidstilsynet/design-theme` is now part of this package, and `@arbeidstilsynet/design-theme` will no longer be updated. To migrate, replace `import "@arbeidstilsynet/design-theme"` or `import "@arbeidstilsynet/design-theme/arbeidstilsynet.css"` with `import "@arbeidstilsynet/design-css/theme.css"`, then uninstall `@arbeidstilsynet/design-theme`. `.css` subpath imports of the package's CSS and its upstream component CSS now also resolve types, so TypeScript with `noUncheckedSideEffectImports` doesn't need a `*.css` declaration for them. ([#1562](https://github.com/Arbeidstilsynet/design/pull/1562))

### Patch Changes

- Update Designsystemet to [1.25.0](https://github.com/digdir/designsystemet/releases/tag/v1.25.0). **Popover** and **Dropdown** no longer flash in the wrong place for a frame when opened, and **Tooltip** repositions when its text changes. **Suggestion** has more space between the input and chips. Read-only inputs and selects no longer accept dropped content. ([#1573](https://github.com/Arbeidstilsynet/design/pull/1573))

- **CSS**: `@digdir/designsystemet-css` is now a devDependency, since its CSS is bundled into this package at build time. ([#1562](https://github.com/Arbeidstilsynet/design/pull/1562))

- **CSS**: Minify the published CSS. The build never set `NODE_ENV=production`, so cssnano was skipped. ([#1549](https://github.com/Arbeidstilsynet/design/pull/1549))

- **Theme**: In light mode, `accent` `text-default` is darker (`#04312D`), so it looks less green. ([#1571](https://github.com/Arbeidstilsynet/design/pull/1571))

- **Theme**: In light mode, the `warning` text and border colors are browner and darker, so they match the rest of the warning colors. `text-subtle` now has enough contrast against white. ([#1571](https://github.com/Arbeidstilsynet/design/pull/1571))

## 0.13.0

Released: 2026-12-03

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.24.1`. ([#1524](https://github.com/Arbeidstilsynet/design/pull/1524))
  Updated dependency `@digdir/designsystemet-react` to `1.24.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.24.1`.
  Updated dependency `@digdir/designsystemet` to `1.24.1`.

## 0.12.6

Released: 2026-11-30

### Patch Changes

- **Header**: Center the header illustration and reduce gap between illustration and logo ([#1493](https://github.com/Arbeidstilsynet/design/pull/1493))

## 0.12.5

Released: 2026-10-28

### Patch Changes

- **Link**: Remove redundant visited color override. Designsystemet already uses the link color for visited links. ([#1370](https://github.com/Arbeidstilsynet/design/pull/1370))

## 0.12.4

Released: 2026-10-12

No changes in this release.

## 0.12.3

Released: 2026-10-06

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.23.0`. ([#1279](https://github.com/Arbeidstilsynet/design/pull/1279))
  Updated dependency `@digdir/designsystemet-react` to `1.23.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.23.0`.
  Updated dependency `@digdir/designsystemet` to `1.23.0`.

## 0.12.2

Released: 2026-09-23

### Patch Changes

- **Chip**: Changed the default background color from `surface-tinted` to `surface-default`. ([#1231](https://github.com/Arbeidstilsynet/design/pull/1231))

## 0.12.1

Released: 2026-09-21

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.22.0`. ([#1200](https://github.com/Arbeidstilsynet/design/pull/1200))
  Updated dependency `@digdir/designsystemet` to `1.22.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.22.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.22.0`.

## 0.12.0

Released: 2026-09-09

### Minor Changes

- Updated dependency `@digdir/designsystemet-css` to `1.21.0`. ([#1183](https://github.com/Arbeidstilsynet/design/pull/1183))
  Updated dependency `@digdir/designsystemet` to `1.21.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.21.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.21.0`.

## 0.11.1

Released: 2026-06-23

### Patch Changes

- **Button**: Updated background color of hovered/active buttons. ([#973](https://github.com/Arbeidstilsynet/design/pull/973))

## 0.11.0

Released: 2026-06-23

### Minor Changes

- **Steps**: New component 🎉 Based on the [Steps component by Mattilsynet](https://github.com/Mattilsynet/design/tree/next/designsystem/steps). ([#958](https://github.com/Arbeidstilsynet/design/pull/958))

### Patch Changes

- **FilePicker**: Use the standard danger color context for file remove buttons in the files table. ([#935](https://github.com/Arbeidstilsynet/design/pull/935))

- **FilePicker**: Restyle the dropzone to match the updated Gnist design. FilePicker now uses the default main color context and contextual color tokens for the dropzone outline and backgrounds, while the hover state keeps the dashed border and the drag state drops the elevation shadow. ([#935](https://github.com/Arbeidstilsynet/design/pull/935))

- **Link**: Override styles to match updated Gnist design. Changes default text color from `text-subtle` to `text-default`, hover color to `base-hover`, and visited color to match default. ([#918](https://github.com/Arbeidstilsynet/design/pull/918))

- Updated dependency `@digdir/designsystemet-css` to `1.16.1`. ([#964](https://github.com/Arbeidstilsynet/design/pull/964))
  Updated dependency `@digdir/designsystemet` to `1.16.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.16.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.16.1`.

- **Suggestion**: upstream redesign for Suggestion from [@digdir/designsystemet-css@1.14.0](https://github.com/digdir/designsystemet/releases/tag/v1.14.0) ([#861](https://github.com/Arbeidstilsynet/design/pull/861))

## 0.10.4

Released: 2026-04-27

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.13.3`. ([#802](https://github.com/Arbeidstilsynet/design/pull/802))
  Updated dependency `@digdir/designsystemet` to `1.13.3`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.3`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.3`.

## 0.10.3

Released: 2026-04-07

### Patch Changes

- **ToggleGroup**: fix missing active styles ([#774](https://github.com/Arbeidstilsynet/design/pull/774))

- Updated dependency `@digdir/designsystemet-css` to `1.13.1`. ([#763](https://github.com/Arbeidstilsynet/design/pull/763))
  Updated dependency `@digdir/designsystemet` to `1.13.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.1`.

## 0.10.2

Released: 2026-03-25

### Patch Changes

- **Header**: Remove hardcoded header height in mobile view ([#748](https://github.com/Arbeidstilsynet/design/pull/748))

## 0.10.1

Released: 2026-03-24

### Patch Changes

- **Header**: decreased font size to avoid overly large links with the change in theme `v0.7.0` ([#746](https://github.com/Arbeidstilsynet/design/pull/746))

## 0.10.0

Released: 2026-03-18

## 0.9.2

Released: 2026-03-18

### Patch Changes

- **Header**: Adjusted font sizes, increased menu button size on mobile view, added padding to menu badges and fixed misalignment issue of the menu dropdown (Regressions from recent changes). ([#735](https://github.com/Arbeidstilsynet/design/pull/735))

## 0.9.1

Released: 2026-03-17

### Patch Changes

- **Pagination**: fix missing current page styles when using `usePagination` ([#731](https://github.com/Arbeidstilsynet/design/pull/731))

- Updated dependency `@digdir/designsystemet-css` to `1.13.0`. ([#729](https://github.com/Arbeidstilsynet/design/pull/729))
  Updated dependency `@digdir/designsystemet` to `1.13.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.0`.

## 0.9.0

Released: 2026-03-09

### Minor Changes

- Several fixes and minor changes from `@digdir/designsystemet*`, see [v1.12.0 release](https://github.com/digdir/designsystemet/releases/tag/v1.12.0). Note that the new `@digdir/designsystemet-web` package for web components is not re-exported, but can be used as is with our css and theme packages. ([#683](https://github.com/Arbeidstilsynet/design/pull/683))

### Patch Changes

- **FilePicker**: change body text back from small to default medium. This is meant to be used with the new change to base size in theme package. ([#670](https://github.com/Arbeidstilsynet/design/pull/670))

- **Button**: Overwritten default styles (colors and padding) + updated stories. ([#667](https://github.com/Arbeidstilsynet/design/pull/667))

- Updated dependency `@digdir/designsystemet` to `1.12.1`. ([#683](https://github.com/Arbeidstilsynet/design/pull/683))
  Updated dependency `@digdir/designsystemet-css` to `1.12.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.12.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.12.1`.

## 0.8.2

Released: 2026-02-18

### Patch Changes

- **Header**: increased `--at-header-max-width` to 108 rem. Also reduced horizontal padding to 1 rem. ([#663](https://github.com/Arbeidstilsynet/design/pull/663))

## 0.8.1

Released: 2026-02-12

### Patch Changes

- **Security**: Updated the transitive `qs` dependency to a patched version that fixes a reported vulnerability. ([#648](https://github.com/Arbeidstilsynet/design/pull/648))

## 0.8.0

Released: 2026-02-12

### Minor Changes

- **LightDarkImage**: new component that replaces `LightDarkLogo`. `LightDarkImage` can be used with any pair of images to alternate based on current color scheme. `LogoBlack`, `LogoWhite`, `LogoGreen` are still exported. ([#639](https://github.com/Arbeidstilsynet/design/pull/639))

### Patch Changes

- **Header**: updated styling, including tweaked padding and added top margin. `Header.Menu` now properly places `Switch` children. ([#644](https://github.com/Arbeidstilsynet/design/pull/644))

## 0.7.1

Released: 2026-02-11

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.11.1`. ([#623](https://github.com/Arbeidstilsynet/design/pull/623))
  Updated dependency `@digdir/designsystemet` to `1.11.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.11.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.11.1`.

## 0.7.0

Released: 2026-02-06

### Minor Changes

- Updated the styles of the header component + New header menu row component ([#606](https://github.com/Arbeidstilsynet/design/pull/606))

### Patch Changes

- Updated dependency `@types/node` to `24.10.10`. ([#613](https://github.com/Arbeidstilsynet/design/pull/613))

- Updated dependency `autoprefixer` to `10.4.24`. ([#577](https://github.com/Arbeidstilsynet/design/pull/577))

## 0.6.0

Released: 2026-01-28

### Minor Changes

- Header: set max-width on contents, configurable with CSS variable `--at-header-max-width`. Defaults to 82.5rem (~1320px). ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

- Header: full rewrite, new API using compound components ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

### Patch Changes

- Header: fix background overlay in mobile covering Header logo and menu button ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

- Updated dependency `postcss-nesting` to `14.0.0`. ([#541](https://github.com/Arbeidstilsynet/design/pull/541))

- Updated dependency `@digdir/designsystemet-css` to `1.11.0`. ([#557](https://github.com/Arbeidstilsynet/design/pull/557))
  Updated dependency `@digdir/designsystemet` to `1.11.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.11.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.11.0`.

- Updated dependency `@types/node` to `24.10.9`. ([#546](https://github.com/Arbeidstilsynet/design/pull/546))

## 0.5.0

Released: 2026-01-08

### Minor Changes

- Export upstream individual CSS files ([#519](https://github.com/Arbeidstilsynet/design/pull/519))

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.9.0`. ([#519](https://github.com/Arbeidstilsynet/design/pull/519))
  Updated dependency `@digdir/designsystemet` to `1.9.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.9.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.9.0`.

- Updated dependency `autoprefixer` to `10.4.23`. ([#512](https://github.com/Arbeidstilsynet/design/pull/512))

- FilePicker: Decrease font size to small. Delete button now scales with data-size. ([#523](https://github.com/Arbeidstilsynet/design/pull/523))

## 0.4.1

Released: 2025-12-11

### Patch Changes

- Header: use nav for links ([#492](https://github.com/Arbeidstilsynet/design/pull/492))

- Header: moved links into menu in mobile view, added close button ([#492](https://github.com/Arbeidstilsynet/design/pull/492))

## 0.4.0

Released: 2025-12-09

### Minor Changes

- Header: complete redesign ([#487](https://github.com/Arbeidstilsynet/design/pull/487))

- Update upstream @digdir/designsystemet to v1.8.0 ([#489](https://github.com/Arbeidstilsynet/design/pull/489))

## 0.3.6

Released: 2025-11-26

### Patch Changes

- Activate release immutability ([#456](https://github.com/Arbeidstilsynet/design/pull/456))

## 0.3.5

Released: 2025-11-17

### Patch Changes

- Updated dependency `autoprefixer` to `10.4.22`. ([#433](https://github.com/Arbeidstilsynet/design/pull/433))

## 0.3.4

Released: 2025-11-04

### Patch Changes

- FilePicker: remove duplicate selector ([#411](https://github.com/Arbeidstilsynet/design/pull/411))

- Updated dependency `cssnano` to `7.1.2`. ([#408](https://github.com/Arbeidstilsynet/design/pull/408))

## 0.3.3

Released: 2025-10-21

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.6.1`. ([#374](https://github.com/Arbeidstilsynet/design/pull/374))
  Updated dependency `@digdir/designsystemet` to `1.6.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.6.1`.

## 0.3.2

Released: 2025-10-13

### Patch Changes

- chore: use trusted publisher for npm ([#367](https://github.com/Arbeidstilsynet/design/pull/367))

## 0.3.1

Released: 2025-10-02

### Patch Changes

- Update FilePicker look, render semantic list for files ([#318](https://github.com/Arbeidstilsynet/design/pull/318))

- FilePicker: scale width with data-size ([#332](https://github.com/Arbeidstilsynet/design/pull/332))

- Rename --ds-disabled-opacity to --ds-opacity-disabled ([#326](https://github.com/Arbeidstilsynet/design/pull/326))

- FilePicker: show files as table instead of list ([#331](https://github.com/Arbeidstilsynet/design/pull/331))

- Updated dependency `@digdir/designsystemet-css` to `1.6.0`. ([#336](https://github.com/Arbeidstilsynet/design/pull/336))
  Updated dependency `@digdir/designsystemet` to `1.6.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.6.0`.

- Fix missing opacity on disabled button ([#324](https://github.com/Arbeidstilsynet/design/pull/324))

## 0.3.0

Released: 2025-09-22

### Minor Changes

- LightDarkLogo: New component ([#306](https://github.com/Arbeidstilsynet/design/pull/306))

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.5.1`. ([#313](https://github.com/Arbeidstilsynet/design/pull/313))
  Updated dependency `@digdir/designsystemet` to `1.5.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.5.1`.

## 0.2.0

Released: 2025-09-16

### Minor Changes

- Add Header component ([#283](https://github.com/Arbeidstilsynet/design/pull/283))
  Add Logo for light/dark mode

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.5.0`. ([#290](https://github.com/Arbeidstilsynet/design/pull/290))
  Updated dependency `@digdir/designsystemet` to `1.5.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.5.0`.

- FilePicker: change border and background on Dropzone when dragging files ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

- FilePicker: accessibility tweaks, avoid nested button and input ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

## 0.1.5

Released: 2025-09-04

### Patch Changes

- Updated dependency `cssnano` to `7.1.1`. ([#248](https://github.com/Arbeidstilsynet/design/pull/248))

- Updated dependency `@digdir/designsystemet-css` to `1.4.0`. ([#243](https://github.com/Arbeidstilsynet/design/pull/243))
  Updated dependency `@digdir/designsystemet` to `1.4.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.4.0`.

## 0.1.4

Released: 2025-08-19

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.1.10`. ([#215](https://github.com/Arbeidstilsynet/design/pull/215))
  Updated dependency `@digdir/designsystemet` to `1.1.10`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.10`.

## 0.1.3

Released: 2025-08-05

### Patch Changes

- Add type declarations ([#201](https://github.com/Arbeidstilsynet/design/pull/201))

## 0.1.2

Released: 2025-08-04

### Patch Changes

- Updated dependency `cssnano` to `7.1.0`. ([#181](https://github.com/Arbeidstilsynet/design/pull/181))

- Updated dependency `@digdir/designsystemet-css` to `1.1.9`. ([#187](https://github.com/Arbeidstilsynet/design/pull/187))
  Updated dependency `@digdir/designsystemet` to `1.1.9`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.9`.

## 0.1.1

Released: 2025-06-24

### Patch Changes

- Update readme ([#154](https://github.com/Arbeidstilsynet/design/pull/154))

## 0.1.0

Released: 2025-06-20

### Minor Changes

- **FilePicker**: New component ([#137](https://github.com/Arbeidstilsynet/design/pull/137))

### Patch Changes

- Remove EXPERIMENTAL_MultiSuggestion ([#141](https://github.com/Arbeidstilsynet/design/pull/141))

- Updated dependency `@digdir/designsystemet-css` to `1.1.0`. ([#141](https://github.com/Arbeidstilsynet/design/pull/141))
  Updated dependency `@digdir/designsystemet` to `1.1.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.0`.

## 0.0.8

Released: 2025-06-04

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.0.8`. ([#100](https://github.com/Arbeidstilsynet/design/pull/100))

## 0.0.7

Released: 2025-05-20

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.0.6`. ([#59](https://github.com/Arbeidstilsynet/design/pull/59))

## 0.0.6

Released: 2025-05-13

### Patch Changes

- Add changelog date as a new paragraph instead of in version heading. This fixes an issue with the versioning PR description containing the entire changelog. ([#38](https://github.com/Arbeidstilsynet/design/pull/38))

## 0.0.5 (2025-05-13)

### Patch Changes

- Add dates to changelog ([#33](https://github.com/Arbeidstilsynet/design/pull/33))

## 0.0.4

### Patch Changes

- Simplify changelog ([#11](https://github.com/Arbeidstilsynet/design/pull/11))

## 0.0.3

### Patch Changes

- [#8](https://github.com/Arbeidstilsynet/design/pull/8) [`aef4b92`](https://github.com/Arbeidstilsynet/design/commit/aef4b924b310115ad6112f67fd0300bf0437cbc5) Thanks [@vaernion](https://github.com/vaernion)! - Trigger release

## 0.0.2

### Patch Changes

- [#1](https://github.com/Arbeidstilsynet/design/pull/1) [`e6a015b`](https://github.com/Arbeidstilsynet/design/commit/e6a015bac275df8c344523fbb5925897a3cb4645) Thanks [@vaernion](https://github.com/vaernion)! - Prettier format

- [#1](https://github.com/Arbeidstilsynet/design/pull/1) [`e6a015b`](https://github.com/Arbeidstilsynet/design/commit/e6a015bac275df8c344523fbb5925897a3cb4645) Thanks [@vaernion](https://github.com/vaernion)! - Add concurrency config for workflows

- [#2](https://github.com/Arbeidstilsynet/design/pull/2) [`30d348a`](https://github.com/Arbeidstilsynet/design/commit/30d348a7712b47c70130525b09475d5acdc0edcc) Thanks [@vaernion](https://github.com/vaernion)! - Use @changesets/changelog-github

- [#2](https://github.com/Arbeidstilsynet/design/pull/2) [`30d348a`](https://github.com/Arbeidstilsynet/design/commit/30d348a7712b47c70130525b09475d5acdc0edcc) Thanks [@vaernion](https://github.com/vaernion)! - Use changesets/action for release
