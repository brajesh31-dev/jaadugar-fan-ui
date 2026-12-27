# Storybook Route: visual system and customization

[Stylesheet](../storybook-route.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper-style card list with numbered row text and summary mock units. Maintain explicit fictional wording, not kilometers or travel times. No real route data or navigation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private ordered fictional place/unit entries. Add appends selected story label and whole toy units1–20 if valid; repeated label allowed. Row number is insertion order, summary sums abstract units. Undo pops latest entry; native disabled when empty. No map, directions, geographic distance, routing, actual travel plan or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
