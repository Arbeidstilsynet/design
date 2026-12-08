---
"@arbeidstilsynet/design-css": minor
---

**Theme**: The theme from `@arbeidstilsynet/design-theme` is now part of this package, and `@arbeidstilsynet/design-theme` will no longer be updated. To migrate, replace `import "@arbeidstilsynet/design-theme"` or `import "@arbeidstilsynet/design-theme/arbeidstilsynet.css"` with `import "@arbeidstilsynet/design-css/theme.css"`, then uninstall `@arbeidstilsynet/design-theme`. `.css` subpath imports of the package's CSS and its upstream component CSS now also resolve types, so TypeScript with `noUncheckedSideEffectImports` doesn't need a `*.css` declaration for them.
