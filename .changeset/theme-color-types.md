---
"@arbeidstilsynet/design-css": patch
"@arbeidstilsynet/design-react": patch
---

**Theme**: Importing `@arbeidstilsynet/design-css/theme.css` in TypeScript now narrows `Color` to the theme's colors, so `data-color` suggests them. `data-color` on Gnist components also suggests the severity colors and still accepts any string, like on Designsystemet's components. Fixes #985.

⚠️ Breaking: `Color`, also when imported from `@arbeidstilsynet/design-react`, was `string` and now only accepts the theme's colors, so explicit `Color` annotations reject values such as `"warning"` that compiled before. Widen such annotations to `DefaultProps["data-color"]` from `@arbeidstilsynet/design-react`, or to `Color | SeverityColors` from `@digdir/designsystemet-types`.
