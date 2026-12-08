# @arbeidstilsynet/design-css

This package wraps [@digdir/designsystemet-css](https://www.npmjs.com/package/@digdir/designsystemet-css) and adds CSS for additional components based on [designsystemet.no](https://www.designsystemet.no).

It also includes Arbeidstilsynet's theme, generated from our [design tokens](../../docs/TOKENS.md).

Our additional components use the [@layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer) `at.components`. CSS tweaks to base components use the layer `at.overrides`. Base components still use layers prefixed with `ds`.

## Usage

```ts
// layout.tsx or other top level component.
// These only have to be imported once.
import "@arbeidstilsynet/design-css";
import "@arbeidstilsynet/design-css/theme.css";
```

Alternatively, import in CSS:

```css
/* global.css */
@import "@arbeidstilsynet/design-css";
@import "@arbeidstilsynet/design-css/theme.css";
```

Importing the theme from TypeScript also narrows the `Color` type from
`@digdir/designsystemet-types` to the theme's colors, so `data-color` suggests
them. `data-color` still accepts any string. Importing the theme only from CSS
doesn't narrow the type.

The theme can be replaced by another Designsystemet theme: import that theme
instead of ours.

## Individual component CSS

For convenience, upstream individual files can be imported from this package:

```ts
import "@arbeidstilsynet/design-css/digdir/button.css";
```

Our components can also be imported standalone:

```ts
import "@arbeidstilsynet/design-css/filepicker.css";
```
