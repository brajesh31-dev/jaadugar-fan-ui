# Star Motif Count: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labelled range pairs and static decorative glyphs. Inputs retain focus while spans rebuilt. Summary count and star percentage independent of glyph visibility. No actual sky data, timer or sound.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Percent rounded to whole number, count exact. Empty collection yields no spans, 0% explicit convention not undefined display. No real celestial count, speed, time, coordinates or weather. No export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
