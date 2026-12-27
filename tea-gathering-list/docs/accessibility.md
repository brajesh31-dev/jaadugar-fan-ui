# Tea Gathering List: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated label wraps native checkbox and text. Toggling checkbox updates meter/summary without replacing DOM, unlike Add/Reset which rebuild all rows. Duplicate labels may need row context. Persistent Add/Reset, actual native progress max count and value ready. Read summary independent of bar.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Add does not clear text; empty trimmed ignored, repeated names allowed. Reset only changes completion values, retains original/additional labels and list count. Meter max total length not fixed initial three. No real preparation guidance, task assignment, event notification or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
