# Ornamental Bookplate: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled initials text, shape select and color use input. SVG accessible name decorative manuscript bookplate. Whole node content rebuilt but fields persist, state readable from shape/initials summary. Review contrast separately; no custom event.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Uppercase can expand Unicode strings despite native maxlength3; no trim or nonempty check. Blank allowed. Count of rects includes background frame, do not mistake it for additional motif. Digital ornament only, no valid signature or official document.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
