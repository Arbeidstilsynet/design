---
"@arbeidstilsynet/design-css": minor
"@arbeidstilsynet/design-react": minor
---

**Theme**: Importing `@arbeidstilsynet/design-css/theme.css` in TypeScript now narrows `Color` to the theme's colors, so `data-color` suggests them. `data-color` on Gnist components also suggests the severity colors and still accepts any string, like on Designsystemet's components. `@arbeidstilsynet/design-react` now also exports the `SeverityColors` type. Fixes #985.
