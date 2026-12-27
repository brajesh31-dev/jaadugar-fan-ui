# Story Sequence: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated Up [label] buttons identify current row; first disabled. Entire list rebuilt on move without explicit focus restoration. Persistent Check/Reset allow current verification; stale verdict after edit is a separate state. Read visible ordered labels.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Native first-row disabled guard is the only boundary before swapping; do not bypass. No undo beyond moving back or reset. Check does not track actual activity or correctness outside the fixed toy sequence. No export or real event invitation.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
