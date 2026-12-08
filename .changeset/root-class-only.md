---
"@arbeidstilsynet/design-react": minor
"@arbeidstilsynet/design-css": minor
---

**Header**: ⚠️ Breaking: The `at-header__*` classes are removed. Only the root keeps a class (`at-header`). Instead of targeting `.at-header__container`, style the root through `className`. Parts use `data-header="title|logo|illustration|navbar|menu|menu-row|menu-icon|menu-badge|mobile"`, and `Header.MenuBadge` replaces its `color` prop with `data-color`.

**FilePicker**: ⚠️ Breaking: The `at-filepicker-*`, `is-drag` and `has-error` classes are removed. Only the root keeps a class (`at-filepicker`). To target parts, use `data-filepicker="dropzone|files|errors"`. The dropzone button has `data-dragging` while a file is dragged over it and `data-error` when there are errors.

**Steps**: ⚠️ Breaking: The `at-steps__*` classes are removed. Only the root keeps a class (`at-steps`). Each step is `.at-steps > li` and keeps its `data-state`. Other parts use `data-steps="mark|title|description|details"`.
