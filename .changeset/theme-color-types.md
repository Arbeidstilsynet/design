---
"@arbeidstilsynet/design-css": patch
"@arbeidstilsynet/design-react": patch
---

**Theme**: Importing `@arbeidstilsynet/design-css/theme.css` in TypeScript now narrows `Color` to the theme's colors, so `data-color` suggests them. `data-color` on Gnist components also suggests the severity colors and still accepts any string, like on Designsystemet's components. Fixes #985.
