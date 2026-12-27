# Study Bookmarks: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native text/number fields, Add and existing Export; generated Remove named label. Duplicate titles can have identical accessible names; use unique row/page context. Rebuild no explicit focus recovery. Summary count all, export remains available empty.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank page becomes0 invalid; invalid labels/pages redraw unchanged. Input remains after Add, enabling repeated records. Numeric sort stable for same page; removal identity only. Existing export would include deliberately entered local content, no private data or external action. No file generated.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
