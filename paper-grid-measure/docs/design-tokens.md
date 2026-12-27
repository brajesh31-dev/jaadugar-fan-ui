# Paper Grid Measure: visual system and customization

[Stylesheet](../paper-grid-measure.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Fixed viewBox240×200, paper background, 80 evenly spaced decorative cells with muted fill and border. Distinct filled cells and numeric model text convey selection; no physical paper representation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Native width1–10 and height1–8. Creates fixed background rect plus 80 cell rectangles in 10×8 grid, selects colored cells whose indices are below chosen width/height. Area w×h square mock units. This is decorative integer cell counting, not physical paper dimensions, measurement, material calculation, fabrication or engineering.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
