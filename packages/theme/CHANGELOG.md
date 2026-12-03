# @arbeidstilsynet/design-theme

## 0.10.1

Released: 2026-12-03

### Patch Changes

- Regenerate design-tokens and theme with `@digdir/designsystemet` CLI `v1.24.1`. ([#1524](https://github.com/Arbeidstilsynet/design/pull/1524))

## 0.10.0

Released: 2026-10-06

### Minor Changes

- Regenerate design-tokens and theme with `@digdir/designsystemet` CLI `v1.23.0`. Adds a `ds.theme.forced-colors` layer that maps color tokens to system colors when `forced-colors: active`. ([#1279](https://github.com/Arbeidstilsynet/design/pull/1279))

## 0.9.0

Released: 2026-09-09

### Minor Changes

- Regenerate design-tokens with CLI v1.21.0 and migrate colors to flat structure. Generated CSS tokens are unchanged except for `--ds-color-focus-outer`. ([#1183](https://github.com/Arbeidstilsynet/design/pull/1183))

- **Colors**: updated light and dark mode colors for `neutral` ([#1138](https://github.com/Arbeidstilsynet/design/pull/1138))

## 0.8.1

Released: 2026-06-23

### Patch Changes

- **Colors**: Updated color palettes with distinct hover/active colors as well as darker grey for `--ds-color-neutral-surface-tinted` ([#951](https://github.com/Arbeidstilsynet/design/pull/951))

## 0.8.0

Released: 2026-03-26

### Minor Changes

- Changed dark mode colors for `accent`, `neutral`, `reverse` ([#756](https://github.com/Arbeidstilsynet/design/pull/756))

## 0.7.0

Released: 2026-03-24

### Minor Changes

- Increased size scale by reducing `--ds-size-base` from 24 to 20. `--ds-size-base` is a divisor for calculating `--ds-size-unit` and `--_ds-font-size-factor`. This affects all size tokens and all text. This is an increase back up between the previous change (version `0.6.0`) and the original default value. Body text is now `16px`, up from previous `14px` but still smaller than the original `18px`. ([#746](https://github.com/Arbeidstilsynet/design/pull/746))

## 0.6.0

Released: 2026-03-09

### Minor Changes

- Reduced size scale by increasing `--ds-size-base` from 18 to 24. `--ds-size-base` is a divisor for calculating `--ds-size-unit` and `--_ds-font-size-factor`. This affects all use of`--ds-size-[1-30]`tokens. It also affects all text, e.g. medium paragraph (`--ds-body-md-font-size` -> `--ds-font-size-4`) goes from 18px to 14px. ([#670](https://github.com/Arbeidstilsynet/design/pull/670))

## 0.5.0

Released: 2026-02-11

### Minor Changes

- Updated 4 colors (3 accent-\* + base-active) ([#627](https://github.com/Arbeidstilsynet/design/pull/627))

## 0.4.0

Released: 2026-01-08

### Minor Changes

- Regenerate design-tokens, adding new focus tokens from digdir/designsystemet@1.9.0 ([#519](https://github.com/Arbeidstilsynet/design/pull/519))

- Complete change of colors. Full current list of colors: `accent, reverse, blaa, gul, korall, neutral, info, success, warning, danger`. Removed: `brandcolor, myndighet, veileder`. ([#525](https://github.com/Arbeidstilsynet/design/pull/525))

## 0.3.0

Released: 2025-12-09

### Minor Changes

- Complete change of colors. New: `accent, reverse, brandcolor, myndighet, veileder, korall, neutral`. Old (removed or changed): `primary, inspirator, veileder, tilsyn, neutral`. ([#489](https://github.com/Arbeidstilsynet/design/pull/489))

- Update upstream @digdir/designsystemet to v1.8.0 ([#489](https://github.com/Arbeidstilsynet/design/pull/489))

- Complete regeneration of theme using Digdir v1.8 and config file ([#489](https://github.com/Arbeidstilsynet/design/pull/489))

## 0.2.3

Released: 2025-11-26

### Patch Changes

- Activate release immutability ([#456](https://github.com/Arbeidstilsynet/design/pull/456))

## 0.2.2

Released: 2025-10-13

### Patch Changes

- chore: use trusted publisher for npm ([#367](https://github.com/Arbeidstilsynet/design/pull/367))

## 0.2.1

Released: 2025-10-02

### Patch Changes

- Add missing --ds-link-color-visited ([#327](https://github.com/Arbeidstilsynet/design/pull/327))

- Rename --ds-disabled-opacity to --ds-opacity-disabled ([#326](https://github.com/Arbeidstilsynet/design/pull/326))

## 0.2.0

Released: 2025-09-16

### Minor Changes

- Rebuilt theme with @digdir/designsystemet v1.5.0, see size changes in https://github.com/digdir/designsystemet/releases/tag/v1.5.0 ([#291](https://github.com/Arbeidstilsynet/design/pull/291))

## 0.1.0

Released: 2025-09-04

### Minor Changes

- Rename support color brands to inspirator,veileder,tilsyn ([#272](https://github.com/Arbeidstilsynet/design/pull/272))

### Patch Changes

- Endret farger for inspirator light/dark ([#273](https://github.com/Arbeidstilsynet/design/pull/273))

## 0.0.14

Released: 2025-08-05

### Patch Changes

- Add type declarations ([#201](https://github.com/Arbeidstilsynet/design/pull/201))

## 0.0.13

Released: 2025-08-04

### Patch Changes

- Update theme build for digdir v1.1.9 ([#190](https://github.com/Arbeidstilsynet/design/pull/190))

## 0.0.12

Released: 2025-06-24

### Patch Changes

- Update readme ([#154](https://github.com/Arbeidstilsynet/design/pull/154))

## 0.0.11

Released: 2025-06-20

### Patch Changes

- `--ds-size-*` rounding change from `@digdir/designsystemet@1.1.0` ([#141](https://github.com/Arbeidstilsynet/design/pull/141))

## 0.0.10

Released: 2025-06-06

### Patch Changes

- Changed --ds-body-xs-font-size from 0.875 rem to 0.75rem ([#110](https://github.com/Arbeidstilsynet/design/pull/110))

## 0.0.9

Released: 2025-06-04

### Patch Changes

- Regenerate brand css (@digdir/designsystemet@1.0.8) ([#98](https://github.com/Arbeidstilsynet/design/pull/98))

## 0.0.8

Released: 2025-05-13

### Patch Changes

- Add changelog date as a new paragraph instead of in version heading. This fixes an issue with the versioning PR description containing the entire changelog. ([#38](https://github.com/Arbeidstilsynet/design/pull/38))

## 0.0.7 (2025-05-13)

### Patch Changes

- Add dates to changelog ([#33](https://github.com/Arbeidstilsynet/design/pull/33))

## 0.0.6

### Patch Changes

- Fjernet nemndene og arbeidsmiljoportalen ([#27](https://github.com/Arbeidstilsynet/design/pull/27))

## 0.0.5

### Patch Changes

- Remove unused colors types that caused errors ([#24](https://github.com/Arbeidstilsynet/design/pull/24))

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
