# Star Motif Count: visual system and customization

[Stylesheet](../star-motif-count.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Flex-wrap decorative sky panel dark background and gold glyphs25px. Preserve readout and inputs independent of background and font support; no physical sky representation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Two native ranges0–12 for decorative stars and moons. Draw n=a+b spans, stars first and moons second. Summary total motifs and rounded star fraction percent; if zero total, 0% rather than division by zero. Default5 stars/3 moons:8 motifs, round62.5 to63%. No astronomy, real observations, sky prediction, navigation or scientific inference.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
