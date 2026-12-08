---
"@arbeidstilsynet/design-react": minor
"@arbeidstilsynet/design-css": minor
---

**Header**: ⚠️ Breaking: All `at-header__*` classes are removed, so CSS that targets them no longer applies. Only the root keeps a class (`at-header`). Instead of styling inner parts:

- Pass `className` to `Header` and style the root. For example, `.my-header :global(.at-header__container) { padding-inline: … }` becomes `.my-header { padding-inline: … }`.
- Set `--at-header-max-width` to change the content width.
- Use the `color` prop on `Header.MenuBadge`. The `at-header__menu-badge-*` classes are replaced by `data-color`.
- If you must target a part, use its `data-header` attribute: `title`, `logo`, `illustration`, `navbar`, `menu`, `menu-row`, `menu-icon`, `menu-badge` or `mobile`.

**FilePicker**: ⚠️ Breaking: The `at-filepicker-*`, `is-drag` and `has-error` classes are removed. Only the root keeps a class (`at-filepicker`). To target parts, use `data-filepicker="dropzone|files|errors"`. The dropzone button has `data-dragging` while a file is dragged over it and `data-error` when there are errors.

**Steps**: ⚠️ Breaking: The `at-steps__*` classes are removed. Only the root keeps a class (`at-steps`). Each step is `.at-steps > li` and keeps its `data-state`. Other parts use `data-steps="mark|title|description|details"`.
