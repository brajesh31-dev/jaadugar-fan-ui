# Ribbon Pattern: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Labelled select/range input events, static span nodes rebuilt, persistent form controls. Summary text conveys pattern/count independent of glyph rendering. Review font glyph support and native keyboard access; no dynamic per-motif control.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: No per-symbol editing, blending, mixed patterns, randomization or persisted designs. Native range supplies bounds. Decorative stripe symbol is a single glyph repeated, not a real weave design. No actual production or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
