# Parchment Note: visual system and customization

[Stylesheet](../parchment-note.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Parchment body uses white-space:pre-wrap, 18px Georgia text. Preserve line breaks, overflow wrapping and readable title; no new written artifact or image generated.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Title and note body mirrored raw textContent. Summary is JS string length of body (UTF-16 code units), not words or grapheme count. Native max length applies ordinary editing. Existing explicit local plaintext download concatenates title + newline + body, no markup, remote storage, delivery or actual note sent.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
