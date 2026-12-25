# @arbeidstilsynet/design-react

## 0.14.2

Released: 2026-12-25

### Patch Changes

- Updated dependency `@radix-ui/react-slot` to `^1.5.4`. ([#1626](https://github.com/Arbeidstilsynet/design/pull/1626))

- Updated dependency `react-dropzone` to `^20.2.2`. ([#1606](https://github.com/Arbeidstilsynet/design/pull/1606))

## 0.14.1

Released: 2026-12-11

### Patch Changes

- **Header**: The menu button opens the menu with `popovertarget` instead of the deprecated `Dropdown.Trigger`. ([#1582](https://github.com/Arbeidstilsynet/design/pull/1582))

- Updated dependency `@radix-ui/react-slot` to `^1.5.3`. ([#1585](https://github.com/Arbeidstilsynet/design/pull/1585))

## 0.14.0

Released: 2026-12-09

### Minor Changes

- **EnvironmentBanner**: New component 🎉 Shows the current environment, e.g. "Testmiljø", in a banner above `Header`. ([#1553](https://github.com/Arbeidstilsynet/design/pull/1553))

- **Header**: ⚠️ Breaking: The `at-header__*` classes are removed. Only the root keeps a class (`at-header`). Instead of targeting `.at-header__container`, style the root through `className`. Parts use `data-header="title|logo|illustration|navbar|menu|menu-row|menu-icon|menu-badge|mobile"`, and `Header.MenuBadge` replaces its `color` prop with `data-color`. ([#1557](https://github.com/Arbeidstilsynet/design/pull/1557))

  **FilePicker**: ⚠️ Breaking: The `at-filepicker-*`, `is-drag` and `has-error` classes are removed. Only the root keeps a class (`at-filepicker`). To target parts, use `data-filepicker="dropzone|files|errors"`. The dropzone button has `data-dragging` while a file is dragged over it and `data-error` when there are errors.

  **Steps**: ⚠️ Breaking: The `at-steps__*` classes are removed. Only the root keeps a class (`at-steps`). Each step is `.at-steps > li` and keeps its `data-state`. Other parts use `data-steps="mark|title|description|details"`.

- **Theme**: Importing `@arbeidstilsynet/design-css/theme.css` in TypeScript now narrows `Color` to the theme's colors, so `data-color` suggests them. `data-color` on Gnist components also suggests the severity colors and still accepts any string, like on Designsystemet's components. `@arbeidstilsynet/design-react` now also exports the `SeverityColors` type. ([#1562](https://github.com/Arbeidstilsynet/design/pull/1562))

### Patch Changes

- Update Designsystemet to [1.25.0](https://github.com/digdir/designsystemet/releases/tag/v1.25.0). **Popover** and **Dropdown** no longer flash in the wrong place for a frame when opened, and **Tooltip** repositions when its text changes. **Suggestion** has more space between the input and chips. Read-only inputs and selects no longer accept dropped content. ([#1573](https://github.com/Arbeidstilsynet/design/pull/1573))

- Types now work with `moduleResolution` `"node16"` and `"nodenext"`. ([#1570](https://github.com/Arbeidstilsynet/design/pull/1570))

- Mark the package as free of side effects (`"sideEffects": false`), so bundlers can drop unused components. ([#1570](https://github.com/Arbeidstilsynet/design/pull/1570))

- Updated dependency `@navikt/aksel-icons` to `^8.24.0`. ([#1538](https://github.com/Arbeidstilsynet/design/pull/1538))

- Updated dependency `@radix-ui/react-slot` to `^1.5.1`. ([#1560](https://github.com/Arbeidstilsynet/design/pull/1560))

## 0.13.0

Released: 2026-12-03

### Minor Changes

- **AvatarStack**: Re-export stable `AvatarStack` component from `@digdir/designsystemet-react` (`EXPERIMENTAL_AvatarStack` is removed). ([#1524](https://github.com/Arbeidstilsynet/design/pull/1524))

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.24.1`. ([#1524](https://github.com/Arbeidstilsynet/design/pull/1524))
  Updated dependency `@digdir/designsystemet-react` to `1.24.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.24.1`.
  Updated dependency `@digdir/designsystemet` to `1.24.1`.

## 0.12.6

Released: 2026-11-30

### Patch Changes

- Updated dependency `@navikt/aksel-icons` to `^8.23.2`. ([#1506](https://github.com/Arbeidstilsynet/design/pull/1506))

- Updated dependency `react-dropzone` to `^20.2.1`. ([#1476](https://github.com/Arbeidstilsynet/design/pull/1476))

## 0.12.5

Released: 2026-10-28

### Patch Changes

- **FilePicker**: Include the visible remove-button label in its accessible name before the filename. This fixes the label-content-name mismatch reported by axe-core 4.14 and respects custom labels. ([#1388](https://github.com/Arbeidstilsynet/design/pull/1388))

- Updated dependency `react-dropzone` to `^20.1.4`. ([#1352](https://github.com/Arbeidstilsynet/design/pull/1352))

- Updated dependency `@radix-ui/react-slot` to `^1.5.0`. ([#1325](https://github.com/Arbeidstilsynet/design/pull/1325))

- Updated dependency `@navikt/aksel-icons` to `^8.20.0`. ([#1386](https://github.com/Arbeidstilsynet/design/pull/1386))

## 0.12.4

Released: 2026-10-12

### Patch Changes

- **Header**: Hide entire mobile-only dropdown items on desktop to prevent empty rows before resizing. ([#1315](https://github.com/Arbeidstilsynet/design/pull/1315))

- Updated dependency `@navikt/aksel-icons` to `^8.19.0`. ([#1312](https://github.com/Arbeidstilsynet/design/pull/1312))

- Updated dependency `@radix-ui/react-slot` to `^1.4.0`. ([#1293](https://github.com/Arbeidstilsynet/design/pull/1293))

## 0.12.3

Released: 2026-10-06

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.23.0`. ([#1279](https://github.com/Arbeidstilsynet/design/pull/1279))
  Updated dependency `@digdir/designsystemet-react` to `1.23.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.23.0`.
  Updated dependency `@digdir/designsystemet` to `1.23.0`.
- Updated dependency `@navikt/aksel-icons` to `^8.18.0`. ([#1274](https://github.com/Arbeidstilsynet/design/pull/1274))

- Updated dependency `@navikt/aksel-icons` to `^8.17.2`. ([#1259](https://github.com/Arbeidstilsynet/design/pull/1259))

## 0.12.2

Released: 2026-09-23

No changes in this release.

## 0.12.1

Released: 2026-09-21

### Patch Changes

- Updated dependency `react-dropzone` to `^20.1.2`. ([#1212](https://github.com/Arbeidstilsynet/design/pull/1212))

- Updated dependency `@digdir/designsystemet-css` to `1.22.0`. ([#1200](https://github.com/Arbeidstilsynet/design/pull/1200))
  Updated dependency `@digdir/designsystemet` to `1.22.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.22.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.22.0`.
- Add missing `EXPERIMENTAL_SuggestionToggle` to exports, upstream added in `@digdir/designsystemet-react@1.19.0`. Updated `Suggestion` stories to show usage. ([#1200](https://github.com/Arbeidstilsynet/design/pull/1200))

## 0.12.0

Released: 2026-09-09

### Minor Changes

- Updated dependency `@digdir/designsystemet-css` to `1.21.0`. ([#1183](https://github.com/Arbeidstilsynet/design/pull/1183))
  Updated dependency `@digdir/designsystemet` to `1.21.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.21.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.21.0`.

### Patch Changes

- Updated dependency `@radix-ui/react-slot` to `^1.3.3`. ([#1057](https://github.com/Arbeidstilsynet/design/pull/1057))

- Updated dependency `@navikt/aksel-icons` to `8.16.2`. ([#1162](https://github.com/Arbeidstilsynet/design/pull/1162))

- Updated dependency `react-dropzone` to `^20.1.1`. ([#1129](https://github.com/Arbeidstilsynet/design/pull/1129))

## 0.11.1

Released: 2026-06-23

## 0.11.0

Released: 2026-06-23

### Minor Changes

- **Steps**: New component 🎉 Based on the [Steps component by Mattilsynet](https://github.com/Mattilsynet/design/tree/next/designsystem/steps). ([#958](https://github.com/Arbeidstilsynet/design/pull/958))

### Patch Changes

- **FilePicker**: Use the standard danger color context for file remove buttons in the files table. ([#935](https://github.com/Arbeidstilsynet/design/pull/935))

- Updated dependency `@digdir/designsystemet-css` to `1.16.1`. ([#964](https://github.com/Arbeidstilsynet/design/pull/964))
  Updated dependency `@digdir/designsystemet` to `1.16.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.16.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.16.1`.

- Updated dependency `@radix-ui/react-slot` to `^1.3.0`. ([#972](https://github.com/Arbeidstilsynet/design/pull/972))

- Updated dependency `@navikt/aksel-icons` to `^8.13.0`. ([#970](https://github.com/Arbeidstilsynet/design/pull/970))

## 0.10.4

Released: 2026-04-27

### Patch Changes

- Updated dependency `@navikt/aksel-icons` to `^8.10.2`. ([#823](https://github.com/Arbeidstilsynet/design/pull/823))

- Updated dependency `react` to `19.2.5`. ([#788](https://github.com/Arbeidstilsynet/design/pull/788))
  Updated dependency `react-dom` to `19.2.5`.

- Updated dependency `@digdir/designsystemet-css` to `1.13.3`. ([#802](https://github.com/Arbeidstilsynet/design/pull/802))
  Updated dependency `@digdir/designsystemet` to `1.13.3`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.3`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.3`.

## 0.10.3

Released: 2026-04-07

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.13.1`. ([#763](https://github.com/Arbeidstilsynet/design/pull/763))
  Updated dependency `@digdir/designsystemet` to `1.13.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.1`.

## 0.10.2

Released: 2026-03-25

## 0.10.1

Released: 2026-03-24

### Patch Changes

- Updated dependency `@navikt/aksel-icons` to `^8.8.0`. ([#744](https://github.com/Arbeidstilsynet/design/pull/744))

## 0.10.0

Released: 2026-03-18

### Minor Changes

- Removed [React Compiler](https://react.dev/learn/react-compiler) handling in Vite. Consumers should activate React Compiler themselves, e.g. in [Next](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler). ([#738](https://github.com/Arbeidstilsynet/design/pull/738))

- Publish package only as ESM. Removed `main` and `exports.require` from `package.json`. ([#738](https://github.com/Arbeidstilsynet/design/pull/738))

- Removed unintentional `react/jsx-runtime` inclusion in bundle. This should have no negative impact on consumers. ([#738](https://github.com/Arbeidstilsynet/design/pull/738))

## 0.9.2

Released: 2026-03-18

### Patch Changes

- **Header**: Adjusted font sizes, increased menu button size on mobile view, added padding to menu badges and fixed misalignment issue of the menu dropdown (Regressions from recent changes). ([#735](https://github.com/Arbeidstilsynet/design/pull/735))

## 0.9.1

Released: 2026-03-17

### Patch Changes

- Updated dependency `@digdir/designsystemet-css` to `1.13.0`. ([#729](https://github.com/Arbeidstilsynet/design/pull/729))
  Updated dependency `@digdir/designsystemet` to `1.13.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.13.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.13.0`.

- Updated dependency `@navikt/aksel-icons` to `^8.7.0`. ([#714](https://github.com/Arbeidstilsynet/design/pull/714))

## 0.9.0

Released: 2026-03-09

### Minor Changes

- Several fixes and minor changes from `@digdir/designsystemet*`, see [v1.12.0 release](https://github.com/digdir/designsystemet/releases/tag/v1.12.0). Note that the new `@digdir/designsystemet-web` package for web components is not re-exported, but can be used as is with our css and theme packages. ([#683](https://github.com/Arbeidstilsynet/design/pull/683))

### Patch Changes

- Updated dependency `@navikt/aksel-icons` to `^8.6.0`. ([#684](https://github.com/Arbeidstilsynet/design/pull/684))

- Updated dependency `@digdir/designsystemet` to `1.12.1`. ([#683](https://github.com/Arbeidstilsynet/design/pull/683))
  Updated dependency `@digdir/designsystemet-css` to `1.12.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.12.1`.
  Updated dependency `@digdir/designsystemet-types` to `1.12.1`.

- Fix swapped `module` and `main` fields in package ([#688](https://github.com/Arbeidstilsynet/design/pull/688))

## 0.8.2

Released: 2026-02-18

### Patch Changes

- Updated dependency `@navikt/aksel-icons` to `^8.4.1`. ([#659](https://github.com/Arbeidstilsynet/design/pull/659))

- Updated dependency `react-dropzone` to `^15.0.0`. ([#652](https://github.com/Arbeidstilsynet/design/pull/652))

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

- Updated dependency `@navikt/aksel-icons` to `^8.3.0`. ([#545](https://github.com/Arbeidstilsynet/design/pull/545))

## 0.7.0

Released: 2026-02-06

### Minor Changes

- Updated the styles of the header component + New header menu row component ([#606](https://github.com/Arbeidstilsynet/design/pull/606))

### Patch Changes

- Updated dependency `@types/react` to `19.2.10`. ([#572](https://github.com/Arbeidstilsynet/design/pull/572))

- Updated dependency `typescript-eslint` to `8.54.0`. ([#570](https://github.com/Arbeidstilsynet/design/pull/570))

- Updated dependency `jsdom` to `28.0.0`. ([#590](https://github.com/Arbeidstilsynet/design/pull/590))

- Updated dependency `@types/node` to `24.10.10`. ([#613](https://github.com/Arbeidstilsynet/design/pull/613))

- Updated dependency `@storybook/addon-a11y` to `10.2.4`. ([#609](https://github.com/Arbeidstilsynet/design/pull/609))
  Updated dependency `@storybook/addon-docs` to `10.2.4`.
  Updated dependency `@storybook/addon-vitest` to `10.2.4`.
  Updated dependency `@storybook/react-vite` to `10.2.4`.
  Updated dependency `eslint-plugin-storybook` to `10.2.4`.
  Updated dependency `storybook` to `10.2.4`.

- Updated dependency `@vitejs/plugin-react` to `5.1.3`. ([#607](https://github.com/Arbeidstilsynet/design/pull/607))

- Updated dependency `react-dropzone` to `^14.4.0`. ([#574](https://github.com/Arbeidstilsynet/design/pull/574))

- Updated dependency `react` to `19.2.4`. ([#569](https://github.com/Arbeidstilsynet/design/pull/569))
  Updated dependency `react-dom` to `19.2.4`.

## 0.6.0

Released: 2026-01-28

### Minor Changes

- Header: can now use any ReactNode as Logo/Title, allowing link to root ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

- Re-export new component `EXPERIMENTAL_AvatarStack` from `@digdir/designsystemet-react@1.11.0` ([#557](https://github.com/Arbeidstilsynet/design/pull/557))

- Header: set max-width on contents, configurable with CSS variable `--at-header-max-width`. Defaults to 82.5rem (~1320px). ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

- Header: full rewrite, new API using compound components ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

### Patch Changes

- Header: fix background overlay in mobile covering Header logo and menu button ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

- Updated dependency `@types/react` to `19.2.9`. ([#555](https://github.com/Arbeidstilsynet/design/pull/555))

- Updated dependency `vite` to `7.3.1`. ([#529](https://github.com/Arbeidstilsynet/design/pull/529))

- Updated dependency `@navikt/aksel-icons` to `^7.40.0`. ([#544](https://github.com/Arbeidstilsynet/design/pull/544))

- Updated dependency `typescript-eslint` to `8.53.1`. ([#552](https://github.com/Arbeidstilsynet/design/pull/552))

- Updated dependency `@storybook/addon-a11y` to `10.2.0`. ([#558](https://github.com/Arbeidstilsynet/design/pull/558))
  Updated dependency `@storybook/addon-docs` to `10.2.0`.
  Updated dependency `@storybook/addon-vitest` to `10.2.0`.
  Updated dependency `@storybook/react-vite` to `10.2.0`.
  Updated dependency `eslint-plugin-storybook` to `10.2.0`.
  Updated dependency `storybook` to `10.2.0`.

- Updated dependency `@testing-library/react` to `16.3.2`. ([#551](https://github.com/Arbeidstilsynet/design/pull/551))

- Updated dependency `@digdir/designsystemet-css` to `1.11.0`. ([#557](https://github.com/Arbeidstilsynet/design/pull/557))
  Updated dependency `@digdir/designsystemet` to `1.11.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.11.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.11.0`.

- Updated dependency `@types/node` to `24.10.9`. ([#546](https://github.com/Arbeidstilsynet/design/pull/546))

- Header: fix menu close only registering on chevron icon ([#563](https://github.com/Arbeidstilsynet/design/pull/563))

## 0.5.0

Released: 2026-01-08

### Minor Changes

- FilePicker.Files: remove file icons ([#523](https://github.com/Arbeidstilsynet/design/pull/523))

### Patch Changes

- FilePicker.Files: use neutral color by default ([#523](https://github.com/Arbeidstilsynet/design/pull/523))

- Updated dependency `@digdir/designsystemet-css` to `1.9.0`. ([#519](https://github.com/Arbeidstilsynet/design/pull/519))
  Updated dependency `@digdir/designsystemet` to `1.9.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.9.0`.
  Updated dependency `@digdir/designsystemet-types` to `1.9.0`.

- Updated dependency `typescript-eslint` to `8.51.0`. ([#503](https://github.com/Arbeidstilsynet/design/pull/503))

- Updated dependency `jsdom` to `27.4.0`. ([#517](https://github.com/Arbeidstilsynet/design/pull/517))

- Updated dependency `@types/node` to `24.10.4`. ([#509](https://github.com/Arbeidstilsynet/design/pull/509))

- Updated dependency `@navikt/aksel-icons` to `^7.37.0`. ([#521](https://github.com/Arbeidstilsynet/design/pull/521))

- Updated dependency `@vitejs/plugin-react` to `5.1.2`. ([#511](https://github.com/Arbeidstilsynet/design/pull/511))

- Updated dependency `react` to `19.2.3`. ([#515](https://github.com/Arbeidstilsynet/design/pull/515))
  Updated dependency `react-dom` to `19.2.3`.

- Updated dependency `@testing-library/react` to `16.3.1`. ([#506](https://github.com/Arbeidstilsynet/design/pull/506))

- Updated dependency `@eslint/js` to `9.39.2`. ([#513](https://github.com/Arbeidstilsynet/design/pull/513))
  Updated dependency `eslint` to `9.39.2`.

- Updated dependency `vite` to `7.3.0`. ([#518](https://github.com/Arbeidstilsynet/design/pull/518))

- FilePicker: Decrease font size to small. Delete button now scales with data-size. ([#523](https://github.com/Arbeidstilsynet/design/pull/523))

## 0.4.2

Released: 2025-12-16

### Patch Changes

- Add support for custom link components in header ([#498](https://github.com/Arbeidstilsynet/design/pull/498))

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

### Patch Changes

- Use the new `@digdir/designsystemet-theme` package instead of `@digdir/designsystemet/types` for types in DefaultProps ([#489](https://github.com/Arbeidstilsynet/design/pull/489))

- Updated dependency `vite` to `7.2.6`. ([#485](https://github.com/Arbeidstilsynet/design/pull/485))

## 0.3.10

Released: 2025-12-02

### Patch Changes

- Updated dependency `@types/react` to `19.2.7`. ([#459](https://github.com/Arbeidstilsynet/design/pull/459))

- Updated dependency `typescript-eslint` to `8.48.0`. ([#470](https://github.com/Arbeidstilsynet/design/pull/470))

- Updated dependency `@storybook/addon-docs` to `10.1.2`. ([#473](https://github.com/Arbeidstilsynet/design/pull/473))
  Updated dependency `@storybook/addon-vitest` to `10.1.2`.
  Updated dependency `@storybook/react-vite` to `10.1.2`.
  Updated dependency `eslint-plugin-storybook` to `10.1.2`.
  Updated dependency `@storybook/addon-a11y` to `10.1.2`.
  Updated dependency `storybook` to `10.1.2`.

- Updated dependency `@navikt/aksel-icons` to `7.35.0`. ([#460](https://github.com/Arbeidstilsynet/design/pull/460))

## 0.3.9

Released: 2025-11-26

### Patch Changes

- Activate release immutability ([#456](https://github.com/Arbeidstilsynet/design/pull/456))

- Updated dependency `vite` to `7.2.4`. ([#447](https://github.com/Arbeidstilsynet/design/pull/447))

- Updated dependency `@navikt/aksel-icons` to `^7.33.5`. ([#450](https://github.com/Arbeidstilsynet/design/pull/450))

- Updated dependency `@storybook/addon-a11y` to `10.0.8`. ([#448](https://github.com/Arbeidstilsynet/design/pull/448))
  Updated dependency `@storybook/addon-docs` to `10.0.8`.
  Updated dependency `@storybook/addon-vitest` to `10.0.8`.
  Updated dependency `@storybook/react-vite` to `10.0.8`.
  Updated dependency `eslint-plugin-storybook` to `10.0.8`.
  Updated dependency `storybook` to `10.0.8`.

- Updated dependency `@types/react` to `19.2.6`. ([#445](https://github.com/Arbeidstilsynet/design/pull/445))

- Updated dependency `typescript-eslint` to `8.47.0`. ([#451](https://github.com/Arbeidstilsynet/design/pull/451))

## 0.3.8

Released: 2025-11-17

### Patch Changes

- Updated dependency `@types/react` to `19.2.4`. ([#435](https://github.com/Arbeidstilsynet/design/pull/435))
  Updated dependency `@types/react-dom` to `19.2.3`.

- Updated dependency `jsdom` to `27.2.0`. ([#383](https://github.com/Arbeidstilsynet/design/pull/383))

- Updated dependency `@types/node` to `24.10.1`. ([#437](https://github.com/Arbeidstilsynet/design/pull/437))

- Updated dependency `@vitejs/plugin-react` to `5.1.1`. ([#438](https://github.com/Arbeidstilsynet/design/pull/438))

- Updated dependency `@storybook/addon-a11y` to `10.0.7`. ([#436](https://github.com/Arbeidstilsynet/design/pull/436))
  Updated dependency `@storybook/addon-docs` to `10.0.7`.
  Updated dependency `@storybook/addon-vitest` to `10.0.7`.
  Updated dependency `@storybook/react-vite` to `10.0.7`.
  Updated dependency `eslint-plugin-storybook` to `10.0.7`.
  Updated dependency `storybook` to `10.0.7`.

- Updated dependency `@navikt/aksel-icons` to `^7.33.3`. ([#442](https://github.com/Arbeidstilsynet/design/pull/442))

- Updated dependency `typescript-eslint` to `8.46.4`. ([#434](https://github.com/Arbeidstilsynet/design/pull/434))

- Update babel-plugin-react-compiler to stable v1 ([#443](https://github.com/Arbeidstilsynet/design/pull/443))

## 0.3.7

Released: 2025-11-11

### Patch Changes

- Updated dependency `@storybook/addon-docs` to `10.0.6`. ([#427](https://github.com/Arbeidstilsynet/design/pull/427))
  Updated dependency `@storybook/addon-vitest` to `10.0.6`.
  Updated dependency `@storybook/react-vite` to `10.0.6`.
  Updated dependency `eslint-plugin-storybook` to `10.0.6`.
  Updated dependency `@storybook/addon-a11y` to `10.0.6`.
  Updated dependency `storybook` to `10.0.6`.

- Updated dependency `typescript-eslint` to `8.46.3`. ([#418](https://github.com/Arbeidstilsynet/design/pull/418))

- Updated dependency `@radix-ui/react-slot` to `^1.2.4`. ([#422](https://github.com/Arbeidstilsynet/design/pull/422))

- Updated dependency `@eslint/js` to `9.39.1`. ([#419](https://github.com/Arbeidstilsynet/design/pull/419))
  Updated dependency `eslint` to `9.39.1`.

- Updated dependency `@types/node` to `24.10.0`. ([#413](https://github.com/Arbeidstilsynet/design/pull/413))

- Updated dependency `vite` to `7.2.2`. ([#426](https://github.com/Arbeidstilsynet/design/pull/426))

- Updated dependency `@navikt/aksel-icons` to `^7.33.1`. ([#429](https://github.com/Arbeidstilsynet/design/pull/429))

## 0.3.6

Released: 2025-11-04

### Patch Changes

- FilePicker.Errors: use `<output>` as root element instead of `<div>` ([#411](https://github.com/Arbeidstilsynet/design/pull/411))

- Updated dependency `@navikt/aksel-icons` to `^7.32.5`. ([#409](https://github.com/Arbeidstilsynet/design/pull/409))

- Updated dependency `@eslint/js` to `9.39.0`. ([#410](https://github.com/Arbeidstilsynet/design/pull/410))
  Updated dependency `eslint` to `9.39.0`.

- Updated dependency `@types/node` to `24.9.2`. ([#404](https://github.com/Arbeidstilsynet/design/pull/404))

- LightDarkLogo: fix props to be readonly ([#411](https://github.com/Arbeidstilsynet/design/pull/411))

- FilePicker.Dropzone: fix DefaultLabel props to be readonly ([#411](https://github.com/Arbeidstilsynet/design/pull/411))

## 0.3.5

Released: 2025-10-31

### Patch Changes

- Update Storybook dev dependencies ([#403](https://github.com/Arbeidstilsynet/design/pull/403))

- Updated dependency `typescript-eslint` to `8.46.2`. ([#389](https://github.com/Arbeidstilsynet/design/pull/389))

- Updated dependency `eslint-plugin-react-hooks` to `7.0.1`. ([#397](https://github.com/Arbeidstilsynet/design/pull/397))

- Updated dependency `@vitejs/plugin-react` to `5.1.0`. ([#394](https://github.com/Arbeidstilsynet/design/pull/394))

- Updated dependency `vite` to `7.1.12`. ([#392](https://github.com/Arbeidstilsynet/design/pull/392))

- Updated dependency `eslint-plugin-storybook` to `9.1.15`. ([#396](https://github.com/Arbeidstilsynet/design/pull/396))

- Updated dependency `@types/node` to `24.9.1`. ([#398](https://github.com/Arbeidstilsynet/design/pull/398))

- Updated dependency `@storybook/addon-a11y` to `9.1.16`. ([#400](https://github.com/Arbeidstilsynet/design/pull/400))
  Updated dependency `@storybook/addon-docs` to `9.1.16`.
  Updated dependency `@storybook/addon-vitest` to `9.1.16`.
  Updated dependency `@storybook/react-vite` to `9.1.16`.
  Updated dependency `eslint-plugin-storybook` to `9.1.16`.
  Updated dependency `storybook` to `9.1.16`.

- Updated dependency `@navikt/aksel-icons` to `^7.32.3`. ([#385](https://github.com/Arbeidstilsynet/design/pull/385))

## 0.3.4

Released: 2025-10-21

### Patch Changes

- Updated dependency `@types/node` to `22.18.11`. ([#378](https://github.com/Arbeidstilsynet/design/pull/378))

- Updated dependency `@types/react-dom` to `19.2.2`. ([#370](https://github.com/Arbeidstilsynet/design/pull/370))

- Updated dependency `@digdir/designsystemet-css` to `1.6.1`. ([#374](https://github.com/Arbeidstilsynet/design/pull/374))
  Updated dependency `@digdir/designsystemet` to `1.6.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.6.1`.

- Updated dependency `@eslint/js` to `9.38.0`. ([#382](https://github.com/Arbeidstilsynet/design/pull/382))
  Updated dependency `eslint` to `9.38.0`.

- Updated dependency `@storybook/addon-a11y` to `9.1.13`. ([#381](https://github.com/Arbeidstilsynet/design/pull/381))
  Updated dependency `@storybook/addon-docs` to `9.1.13`.
  Updated dependency `@storybook/addon-vitest` to `9.1.13`.
  Updated dependency `@storybook/react-vite` to `9.1.13`.
  Updated dependency `eslint-plugin-storybook` to `9.1.13`.
  Updated dependency `storybook` to `9.1.13`.

- Updated dependency `vite` to `7.1.11`. ([#380](https://github.com/Arbeidstilsynet/design/pull/380))

- Updated dependency `@navikt/aksel-icons` to `^7.32.2`. ([#376](https://github.com/Arbeidstilsynet/design/pull/376))

- Updated dependency `typescript-eslint` to `8.46.1`. ([#371](https://github.com/Arbeidstilsynet/design/pull/371))

## 0.3.3

Released: 2025-10-13

### Patch Changes

- Updated dependency `typescript-eslint` to `8.46.0`. ([#359](https://github.com/Arbeidstilsynet/design/pull/359))

- Updated dependency `eslint-plugin-react-hooks` to `7.0.0`. ([#364](https://github.com/Arbeidstilsynet/design/pull/364))

- Updated dependency `@types/eslint-plugin-jsx-a11y` to `6.10.1`. ([#352](https://github.com/Arbeidstilsynet/design/pull/352))

- Updated dependency `@types/react` to `19.2.2`. ([#360](https://github.com/Arbeidstilsynet/design/pull/360))
  Updated dependency `@types/react-dom` to `19.2.1`.

- Updated dependency `@types/node` to `22.18.9`. ([#365](https://github.com/Arbeidstilsynet/design/pull/365))

- Updated dependency `@types/react` to `19.2.1`. ([#358](https://github.com/Arbeidstilsynet/design/pull/358))

- Updated dependency `@navikt/aksel-icons` to `^7.32.1`. ([#362](https://github.com/Arbeidstilsynet/design/pull/362))

- chore: use trusted publisher for npm ([#367](https://github.com/Arbeidstilsynet/design/pull/367))

## 0.3.2

Released: 2025-10-06

### Patch Changes

- Updated dependency `typescript` to `5.9.3`. ([#344](https://github.com/Arbeidstilsynet/design/pull/344))

- Updated dependency `@types/react` to `19.1.16`. ([#340](https://github.com/Arbeidstilsynet/design/pull/340))

- Updated dependency `@types/react` to `19.1.17`. ([#346](https://github.com/Arbeidstilsynet/design/pull/346))
  Updated dependency `@types/react-dom` to `19.1.11`.

- Updated dependency `@types/node` to `22.18.8`. ([#343](https://github.com/Arbeidstilsynet/design/pull/343))

- Updated dependency `vite` to `7.1.9`. ([#351](https://github.com/Arbeidstilsynet/design/pull/351))

- Updated dependency `typescript-eslint` to `8.45.0`. ([#338](https://github.com/Arbeidstilsynet/design/pull/338))

- Updated dependency `@storybook/addon-a11y` to `9.1.10`. ([#345](https://github.com/Arbeidstilsynet/design/pull/345))
  Updated dependency `@storybook/addon-docs` to `9.1.10`.
  Updated dependency `@storybook/addon-vitest` to `9.1.10`.
  Updated dependency `@storybook/react-vite` to `9.1.10`.
  Updated dependency `eslint-plugin-storybook` to `9.1.10`.
  Updated dependency `storybook` to `9.1.10`.

- Updated dependency `@testing-library/jest-dom` to `6.9.1`. ([#347](https://github.com/Arbeidstilsynet/design/pull/347))

- Updated dependency `@types/react` to `19.2.0`. ([#348](https://github.com/Arbeidstilsynet/design/pull/348))
  Updated dependency `@types/react-dom` to `19.2.0`.
  Updated dependency `react` to `19.2.0`.
  Updated dependency `react-dom` to `19.2.0`.

## 0.3.1

Released: 2025-10-02

### Patch Changes

- Update FilePicker look, render semantic list for files ([#318](https://github.com/Arbeidstilsynet/design/pull/318))

- FilePicker: FilePickerItem can have boolean `hasError` instead of string `error` ([#331](https://github.com/Arbeidstilsynet/design/pull/331))

- FilePicker: show files as table instead of list ([#331](https://github.com/Arbeidstilsynet/design/pull/331))

- Export Color and Size types ([#321](https://github.com/Arbeidstilsynet/design/pull/321))

- Updated dependency `@storybook/addon-vitest` to `9.1.8`. ([#328](https://github.com/Arbeidstilsynet/design/pull/328))
  Updated dependency `@storybook/react-vite` to `9.1.8`.
  Updated dependency `@storybook/addon-a11y` to `9.1.8`.
  Updated dependency `@storybook/addon-docs` to `9.1.8`.
  Updated dependency `eslint-plugin-storybook` to `9.1.8`.
  Updated dependency `storybook` to `9.1.8`.

- Updated dependency `typescript-eslint` to `8.44.1`. ([#322](https://github.com/Arbeidstilsynet/design/pull/322))

- Updated dependency `@types/react` to `19.1.15`. ([#335](https://github.com/Arbeidstilsynet/design/pull/335))

- Updated dependency `@digdir/designsystemet-css` to `1.6.0`. ([#336](https://github.com/Arbeidstilsynet/design/pull/336))
  Updated dependency `@digdir/designsystemet` to `1.6.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.6.0`.

- Updated dependency `@navikt/aksel-icons` to `^7.31.0`. ([#320](https://github.com/Arbeidstilsynet/design/pull/320))

- Updated dependency `@vitejs/plugin-react` to `5.0.4`. ([#333](https://github.com/Arbeidstilsynet/design/pull/333))

- Updated dependency `vite` to `7.1.7`. ([#319](https://github.com/Arbeidstilsynet/design/pull/319))

- Updated dependency `@eslint/js` to `9.36.0`. ([#316](https://github.com/Arbeidstilsynet/design/pull/316))
  Updated dependency `eslint` to `9.36.0`.

- FilePicker.Dropzone: support arbitrary `dropLabel` node ([#331](https://github.com/Arbeidstilsynet/design/pull/331))

## 0.3.0

Released: 2025-09-22

### Minor Changes

- LightDarkLogo: New component ([#306](https://github.com/Arbeidstilsynet/design/pull/306))

### Patch Changes

- Updated dependency `typescript-eslint` to `8.44.0`. ([#304](https://github.com/Arbeidstilsynet/design/pull/304))

- Updated dependency `jsdom` to `27.0.0`. ([#299](https://github.com/Arbeidstilsynet/design/pull/299))

- Updated dependency `@vitejs/plugin-react` to `5.0.3`. ([#308](https://github.com/Arbeidstilsynet/design/pull/308))

- Updated dependency `@types/node` to `22.18.6`. ([#310](https://github.com/Arbeidstilsynet/design/pull/310))

- Updated dependency `@storybook/addon-vitest` to `9.1.7`. ([#312](https://github.com/Arbeidstilsynet/design/pull/312))
  Updated dependency `@storybook/react-vite` to `9.1.7`.
  Updated dependency `@storybook/addon-a11y` to `9.1.7`.
  Updated dependency `@storybook/addon-docs` to `9.1.7`.
  Updated dependency `eslint-plugin-storybook` to `9.1.7`.
  Updated dependency `storybook` to `9.1.7`.

- Updated dependency `vite` to `7.1.6`. ([#311](https://github.com/Arbeidstilsynet/design/pull/311))

- Updated dependency `@digdir/designsystemet-css` to `1.5.1`. ([#313](https://github.com/Arbeidstilsynet/design/pull/313))
  Updated dependency `@digdir/designsystemet` to `1.5.1`.
  Updated dependency `@digdir/designsystemet-react` to `1.5.1`.

## 0.2.0

Released: 2025-09-16

### Minor Changes

- Add Header component ([#283](https://github.com/Arbeidstilsynet/design/pull/283))
  Add Logo for light/dark mode

### Patch Changes

- Exclude stories types from published declarations ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

- Add exports: LogoBlack, LogoGreen, LogoWhite ([#286](https://github.com/Arbeidstilsynet/design/pull/286))

- Updated dependency `@digdir/designsystemet-css` to `1.5.0`. ([#290](https://github.com/Arbeidstilsynet/design/pull/290))
  Updated dependency `@digdir/designsystemet` to `1.5.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.5.0`.

- Updated dependency `@types/react` to `19.1.13`. ([#294](https://github.com/Arbeidstilsynet/design/pull/294))

- Updated dependency `@navikt/aksel-icons` to `^7.30.1`. ([#296](https://github.com/Arbeidstilsynet/design/pull/296))

- Updated dependency `@types/node` to `22.18.3`. ([#293](https://github.com/Arbeidstilsynet/design/pull/293))

- FilePicker: change border and background on Dropzone when dragging files ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

- FilePicker: accessibility tweaks, avoid nested button and input ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

## 0.1.8

Released: 2025-09-09

### Patch Changes

- Updated dependency `@storybook/addon-docs` to `9.1.5`. ([#277](https://github.com/Arbeidstilsynet/design/pull/277))
  Updated dependency `@storybook/react-vite` to `9.1.5`.
  Updated dependency `eslint-plugin-storybook` to `9.1.5`.
  Updated dependency `storybook` to `9.1.5`.

- Updated dependency `@eslint/js` to `9.35.0`. ([#275](https://github.com/Arbeidstilsynet/design/pull/275))
  Updated dependency `eslint` to `9.35.0`.

- Updated dependency `vite` to `7.1.5`. ([#278](https://github.com/Arbeidstilsynet/design/pull/278))

- Updated dependency `typescript-eslint` to `8.43.0`. ([#279](https://github.com/Arbeidstilsynet/design/pull/279))

## 0.1.7

Released: 2025-09-04

### Patch Changes

- Updated dependency `typescript-eslint` to `8.42.0`. ([#269](https://github.com/Arbeidstilsynet/design/pull/269))

- Updated dependency `babel-plugin-react-compiler` to `19.1.0-rc.3`. ([#263](https://github.com/Arbeidstilsynet/design/pull/263))

- Updated dependency `@testing-library/jest-dom` to `6.8.0`. ([#245](https://github.com/Arbeidstilsynet/design/pull/245))

- Updated dependency `@types/node` to `22.18.1`. ([#271](https://github.com/Arbeidstilsynet/design/pull/271))

- Updated dependency `@vitejs/plugin-react` to `5.0.2`. ([#260](https://github.com/Arbeidstilsynet/design/pull/260))

- Updated dependency `@types/react` to `19.1.12`. ([#259](https://github.com/Arbeidstilsynet/design/pull/259))

- Updated dependency `@types/react-dom` to `19.1.9`. ([#262](https://github.com/Arbeidstilsynet/design/pull/262))

- Updated dependency `@digdir/designsystemet-css` to `1.4.0`. ([#243](https://github.com/Arbeidstilsynet/design/pull/243))
  Updated dependency `@digdir/designsystemet` to `1.4.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.4.0`.

- Updated dependency `vite` to `7.1.4`. ([#264](https://github.com/Arbeidstilsynet/design/pull/264))

- Updated dependency `@storybook/addon-docs` to `9.1.4`. ([#266](https://github.com/Arbeidstilsynet/design/pull/266))
  Updated dependency `@storybook/react-vite` to `9.1.4`.
  Updated dependency `eslint-plugin-storybook` to `9.1.4`.
  Updated dependency `storybook` to `9.1.4`.

- Updated dependency `@eslint/js` to `9.34.0`. ([#250](https://github.com/Arbeidstilsynet/design/pull/250))
  Updated dependency `eslint` to `9.34.0`.

## 0.1.6

Released: 2025-08-19

### Patch Changes

- Updated dependency `@storybook/addon-docs` to `9.1.2`. ([#218](https://github.com/Arbeidstilsynet/design/pull/218))
  Updated dependency `@storybook/react-vite` to `9.1.2`.
  Updated dependency `eslint-plugin-storybook` to `9.1.2`.
  Updated dependency `storybook` to `9.1.2`.

- Updated dependency `@testing-library/jest-dom` to `6.7.0`. ([#233](https://github.com/Arbeidstilsynet/design/pull/233))

- Updated dependency `@types/node` to `22.17.2`. ([#234](https://github.com/Arbeidstilsynet/design/pull/234))

- Updated dependency `typescript-eslint` to `8.40.0`. ([#239](https://github.com/Arbeidstilsynet/design/pull/239))

- Updated dependency `@digdir/designsystemet-css` to `1.1.10`. ([#215](https://github.com/Arbeidstilsynet/design/pull/215))
  Updated dependency `@digdir/designsystemet` to `1.1.10`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.10`.

- Updated dependency `vite` to `7.1.2`. ([#222](https://github.com/Arbeidstilsynet/design/pull/222))

- Updated dependency `@types/react` to `19.1.10`. ([#220](https://github.com/Arbeidstilsynet/design/pull/220))

- Updated dependency `@vitejs/plugin-react` to `5.0.1`. ([#240](https://github.com/Arbeidstilsynet/design/pull/240))

- Updated dependency `@eslint/js` to `9.33.0`. ([#212](https://github.com/Arbeidstilsynet/design/pull/212))
  Updated dependency `eslint` to `9.33.0`.

## 0.1.5

Released: 2025-08-05

### Patch Changes

- Update tsconfig and types path ([#201](https://github.com/Arbeidstilsynet/design/pull/201))

## 0.1.4

Released: 2025-08-05

### Patch Changes

- Update colors type import ([#200](https://github.com/Arbeidstilsynet/design/pull/200))

- Updated dependency `typescript` to `5.9.2`. ([#194](https://github.com/Arbeidstilsynet/design/pull/194))

- Updated dependency `@storybook/addon-docs` to `9.1.1`. ([#196](https://github.com/Arbeidstilsynet/design/pull/196))
  Updated dependency `@storybook/react-vite` to `9.1.1`.
  Updated dependency `eslint-plugin-storybook` to `9.1.1`.
  Updated dependency `storybook` to `9.1.1`.

- Updated dependency `typescript-eslint` to `8.39.0`. ([#195](https://github.com/Arbeidstilsynet/design/pull/195))

- Updated dependency `react` to `19.1.1`. ([#192](https://github.com/Arbeidstilsynet/design/pull/192))
  Updated dependency `react-dom` to `19.1.1`.
  Updated dependency `@types/react` to `19.1.9`.
  Updated dependency `@types/react-dom` to `19.1.7`.

## 0.1.3

Released: 2025-08-04

### Patch Changes

- Updated dependency `@vitejs/plugin-react` to `4.7.0`. ([#186](https://github.com/Arbeidstilsynet/design/pull/186))

- Updated dependency `vite` to `7.0.6`. ([#157](https://github.com/Arbeidstilsynet/design/pull/157))

- Updated dependency `eslint-config-prettier` to `10.1.8`. ([#189](https://github.com/Arbeidstilsynet/design/pull/189))

- Updated dependency `typescript-eslint` to `8.37.0`. ([#182](https://github.com/Arbeidstilsynet/design/pull/182))

- Updated dependency `@storybook/addon-docs` to `9.0.17`. ([#183](https://github.com/Arbeidstilsynet/design/pull/183))
  Updated dependency `@storybook/react-vite` to `9.0.17`.
  Updated dependency `eslint-plugin-storybook` to `9.0.17`.
  Updated dependency `storybook` to `9.0.17`.

- Updated dependency `@testing-library/jest-dom` to `6.6.4`. ([#188](https://github.com/Arbeidstilsynet/design/pull/188))

- Updated dependency `@digdir/designsystemet-css` to `1.1.9`. ([#187](https://github.com/Arbeidstilsynet/design/pull/187))
  Updated dependency `@digdir/designsystemet` to `1.1.9`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.9`.

- Updated dependency `@eslint/js` to `9.32.0`. ([#166](https://github.com/Arbeidstilsynet/design/pull/166))
  Updated dependency `eslint` to `9.32.0`.

- Updated dependency `@types/node` to `22.17.0`. ([#171](https://github.com/Arbeidstilsynet/design/pull/171))

## 0.1.2

Released: 2025-06-24

### Patch Changes

- Update readme ([#154](https://github.com/Arbeidstilsynet/design/pull/154))

- Updated dependency `typescript-eslint` to `8.35.0`. ([#152](https://github.com/Arbeidstilsynet/design/pull/152))

- Updated dependency `@storybook/addon-docs` to `9.0.13`. ([#156](https://github.com/Arbeidstilsynet/design/pull/156))
  Updated dependency `@storybook/react-vite` to `9.0.13`.
  Updated dependency `eslint-plugin-storybook` to `9.0.13`.
  Updated dependency `storybook` to `9.0.13`.

## 0.1.1

Released: 2025-06-23

### Patch Changes

- Remove TempExample ([#149](https://github.com/Arbeidstilsynet/design/pull/149))

- Updated dependency `@vitejs/plugin-react` to `4.6.0`. ([#147](https://github.com/Arbeidstilsynet/design/pull/147))

## 0.1.0

Released: 2025-06-20

### Minor Changes

- **FilePicker**: New component ([#137](https://github.com/Arbeidstilsynet/design/pull/137))

### Patch Changes

- Remove EXPERIMENTAL_MultiSuggestion ([#141](https://github.com/Arbeidstilsynet/design/pull/141))

- Updated dependency `@digdir/designsystemet-css` to `1.1.0`. ([#141](https://github.com/Arbeidstilsynet/design/pull/141))
  Updated dependency `@digdir/designsystemet` to `1.1.0`.
  Updated dependency `@digdir/designsystemet-react` to `1.1.0`.

- Updated dependency `@storybook/addon-docs` to `9.0.12`. ([#135](https://github.com/Arbeidstilsynet/design/pull/135))
  Updated dependency `@storybook/react-vite` to `9.0.12`.
  Updated dependency `eslint-plugin-storybook` to `9.0.12`.
  Updated dependency `storybook` to `9.0.12`.

## 0.0.17

Released: 2025-06-17

### Patch Changes

- Updated dependency `@eslint/js` to `9.29.0`. ([#127](https://github.com/Arbeidstilsynet/design/pull/127))
  Updated dependency `eslint` to `9.29.0`.

- Updated dependency `@types/node` to `22.15.32`. ([#129](https://github.com/Arbeidstilsynet/design/pull/129))

- Updated dependency `@storybook/addon-docs` to `9.0.11`. ([#132](https://github.com/Arbeidstilsynet/design/pull/132))
  Updated dependency `@storybook/react-vite` to `9.0.11`.
  Updated dependency `eslint-plugin-storybook` to `9.0.11`.
  Updated dependency `storybook` to `9.0.11`.

- Updated dependency `typescript-eslint` to `8.34.1`. ([#131](https://github.com/Arbeidstilsynet/design/pull/131))

- Updated dependency `@types/react` to `19.1.8`. ([#123](https://github.com/Arbeidstilsynet/design/pull/123))

## 0.0.16

Released: 2025-06-10

### Patch Changes

- Updated dependency `@types/react` to `19.1.7`. ([#115](https://github.com/Arbeidstilsynet/design/pull/115))

- Updated dependency `@types/node` to `22.15.31`. ([#118](https://github.com/Arbeidstilsynet/design/pull/118))

- Updated dependency `typescript-eslint` to `8.34.0`. ([#116](https://github.com/Arbeidstilsynet/design/pull/116))

- Updated dependency `@storybook/addon-docs` to `9.0.6`. ([#111](https://github.com/Arbeidstilsynet/design/pull/111))
  Updated dependency `@storybook/react-vite` to `9.0.6`.
  Updated dependency `eslint-plugin-storybook` to `9.0.6`.
  Updated dependency `storybook` to `9.0.6`.

- Updated dependency `eslint-plugin-storybook` to `9.0.7`. ([#119](https://github.com/Arbeidstilsynet/design/pull/119))

- Updated dependency `@vitejs/plugin-react` to `4.5.2`. ([#117](https://github.com/Arbeidstilsynet/design/pull/117))

## 0.0.15

Released: 2025-06-06

### Patch Changes

- Updated dependency `@types/node` to `22.15.30`. ([#109](https://github.com/Arbeidstilsynet/design/pull/109))

- Updated dependency `@storybook/addon-docs` to `9.0.5`. ([#106](https://github.com/Arbeidstilsynet/design/pull/106))
  Updated dependency `@storybook/react-vite` to `9.0.5`.
  Updated dependency `eslint-plugin-storybook` to `9.0.5`.
  Updated dependency `storybook` to `9.0.5`.

## 0.0.14

Released: 2025-06-04

### Patch Changes

- Updated dependency `eslint-plugin-storybook` to `9.0.4`. ([#105](https://github.com/Arbeidstilsynet/design/pull/105))

- Updated dependency `@types/react-dom` to `19.1.6`. ([#102](https://github.com/Arbeidstilsynet/design/pull/102))

## 0.0.13

Released: 2025-06-04

### Patch Changes

- Updated dependency `@digdir/designsystemet-react` to `1.0.8`. ([#101](https://github.com/Arbeidstilsynet/design/pull/101))

- Updated dependency `typescript-eslint` to `8.33.1`. ([#95](https://github.com/Arbeidstilsynet/design/pull/95))

- Updated dependency `@vitejs/plugin-react` to `4.5.1`. ([#93](https://github.com/Arbeidstilsynet/design/pull/93))

- Update type import in stories for Storybook v9 ([#97](https://github.com/Arbeidstilsynet/design/pull/97))

## 0.0.12

Released: 2025-05-30

### Patch Changes

- Updated dependency `@eslint/js` to `9.28.0`. ([#90](https://github.com/Arbeidstilsynet/design/pull/90))
  Updated dependency `eslint` to `9.28.0`.

- Updated dependency `@types/node` to `22.15.29`. ([#89](https://github.com/Arbeidstilsynet/design/pull/89))

## 0.0.11

Released: 2025-05-27

### Patch Changes

- Updated dependency `@vitejs/plugin-react` to `4.5.0`. ([#77](https://github.com/Arbeidstilsynet/design/pull/77))

- Updated dependency `@types/node` to `22.15.23`. ([#80](https://github.com/Arbeidstilsynet/design/pull/80))

- Updated dependency `typescript-eslint` to `8.33.0`. ([#81](https://github.com/Arbeidstilsynet/design/pull/81))

- Updated dependency `@types/react` to `19.1.6`. ([#79](https://github.com/Arbeidstilsynet/design/pull/79))

## 0.0.10

Released: 2025-05-20

### Patch Changes

- Updated dependency `vite-plugin-dts` to `4.5.4`. ([#54](https://github.com/Arbeidstilsynet/design/pull/54))

- Updated dependency `@storybook/addon-essentials` to `8.6.14`. ([#57](https://github.com/Arbeidstilsynet/design/pull/57))
  Updated dependency `@storybook/addon-interactions` to `8.6.14`.
  Updated dependency `@storybook/addon-onboarding` to `8.6.14`.
  Updated dependency `@storybook/blocks` to `8.6.14`.
  Updated dependency `@storybook/preview-api` to `8.6.14`.
  Updated dependency `@storybook/react` to `8.6.14`.
  Updated dependency `@storybook/react-vite` to `8.6.14`.
  Updated dependency `@storybook/test` to `8.6.14`.
  Updated dependency `storybook` to `8.6.14`.

- Updated dependency `@types/react` to `19.1.4`. ([#55](https://github.com/Arbeidstilsynet/design/pull/55))
  Updated dependency `@types/react-dom` to `19.1.5`.
  Updated dependency `eslint-plugin-react-hooks` to `6.0.0-rc1`.
  Updated dependency `babel-plugin-react-compiler` to `19.1.0-rc.2`.

- Updated dependency `typescript-eslint` to `8.32.1`. ([#51](https://github.com/Arbeidstilsynet/design/pull/51))

- Updated dependency `@eslint/js` to `9.27.0`. ([#61](https://github.com/Arbeidstilsynet/design/pull/61))
  Updated dependency `eslint` to `9.27.0`.

- Updated dependency `@digdir/designsystemet-react` to `1.0.6`. ([#60](https://github.com/Arbeidstilsynet/design/pull/60))

## 0.0.9

Released: 2025-05-16

### Patch Changes

- Fix exports for RSC client boundary ([#42](https://github.com/Arbeidstilsynet/design/pull/42))

## 0.0.8

Released: 2025-05-13

### Patch Changes

- Add changelog date as a new paragraph instead of in version heading. This fixes an issue with the versioning PR description containing the entire changelog. ([#38](https://github.com/Arbeidstilsynet/design/pull/38))

## 0.0.7 (2025-05-13)

### Patch Changes

- Add dates to changelog ([#33](https://github.com/Arbeidstilsynet/design/pull/33))

## 0.0.6

### Patch Changes

- Fix missing use client directive ([#16](https://github.com/Arbeidstilsynet/design/pull/16))

## 0.0.5

### Patch Changes

- Fix missing build in publish ([#14](https://github.com/Arbeidstilsynet/design/pull/14))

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

- [#1](https://github.com/Arbeidstilsynet/design/pull/1) [`e6a015b`](https://github.com/Arbeidstilsynet/design/commit/e6a015bac275df8c344523fbb5925897a3cb4645) Thanks [@vaernion](https://github.com/vaernion)! - Added test for example component

- [#2](https://github.com/Arbeidstilsynet/design/pull/2) [`30d348a`](https://github.com/Arbeidstilsynet/design/commit/30d348a7712b47c70130525b09475d5acdc0edcc) Thanks [@vaernion](https://github.com/vaernion)! - Use changesets/action for release

- [#1](https://github.com/Arbeidstilsynet/design/pull/1) [`e6a015b`](https://github.com/Arbeidstilsynet/design/commit/e6a015bac275df8c344523fbb5925897a3cb4645) Thanks [@vaernion](https://github.com/vaernion)! - Added CI workflow
