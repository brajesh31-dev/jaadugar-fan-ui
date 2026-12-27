# Sky Observation Slips: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled day/sky selects read on Record, filter native change redraw. Static text cards indicate day/category and count; fields stay focusable. Selecting day or category alone does not mutate entries. No actual data recorder or live announcement.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Overwrite by key, no duplicate row for same day. Filter can hide newly recorded row without losing it; All reveals total. There is no remove, reset except reload, actual weather/date source, or export. Categories purely fictional labels, not forecasts.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
