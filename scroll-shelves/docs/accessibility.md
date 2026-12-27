# Scroll Shelves: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled selects read only when File activated; persistent Undo native disabled empty. Static shelf cards contain heading and readable comma-separated topics. Output redraw does not replace select/button. No direct shelf drag or move.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Duplicates are independent records, no capacity or global validation beyond native options. Undo removes last global addition, not last item on the current selected shelf; selections remain unchanged. Reload clears list. No download or personal records.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
