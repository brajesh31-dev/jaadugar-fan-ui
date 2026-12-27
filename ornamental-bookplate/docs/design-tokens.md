# Ornamental Bookplate: visual system and customization

[Stylesheet](../ornamental-bookplate.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

ViewBox240×180, paper frame with gold outline, selected geometric center and pale text. Preserve original visual proportions and text contrast. No actual printing, credential generation or artwork delivery.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Existing SVG rebuilds one fixed decorative frame rect, selected Circle/Diamond/Square geometric center, and separate text. Native letters uppercased via JS and set as textContent. Ink affects shape fill; text remains pale. Summary chosen shape and initials. No export, actual book ownership certification, official seal, signature or credential.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
