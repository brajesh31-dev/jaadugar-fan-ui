# Storybook Route: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native select/number fields read on Add, persistent Add/Undo buttons. Static numbered rows show chosen label and toy units. Summary total independent of real distance; no geographic visual. Use keyboard standard native controls.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Blank number coerces zero and invalid, invalid Add silently redraws unchanged. Duplicate places allowed with same/different toy units. Undo removes latest appended entry, not chosen place. No save, actual travel or route algorithm. Reload empty.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
