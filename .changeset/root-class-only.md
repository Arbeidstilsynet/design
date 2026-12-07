---
"@arbeidstilsynet/design-react": minor
"@arbeidstilsynet/design-css": minor
---

**Header**: ⚠️ Breaking: `at-header__*` classes are removed. Only the root element has a class (`at-header`); parts are styled by structure or `data-header` attributes. Replace custom selectors, e.g. `.at-header__container` → `.at-header > div`.
**FilePicker**: ⚠️ Breaking: `at-filepicker-*` and `is-drag` classes are removed. Only the root element has a class (`at-filepicker`); sub-components use `data-filepicker` attributes, and the dropzone button has `data-dragging` while dragging. The `has-error` class is replaced by `data-error` on the dropzone button.
**Steps**: ⚠️ Breaking: `at-steps__*` classes are removed. Only the root element has a class (`at-steps`); steps are styled as `.at-steps > li`, and other sub-components use `data-steps` attributes.
