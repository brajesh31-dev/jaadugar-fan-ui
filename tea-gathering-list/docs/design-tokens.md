# Tea Gathering List: visual system and customization

[Stylesheet](../tea-gathering-list.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card-style checkbox list and native progress meter. Text labels communicate each state and progress fraction. Preserve native focus and test after Add/Reset. No real invitation or actual event service.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private array starts three fictional checklist labels (cups/paper cards/felt mats), all unchecked. Each checkbox change updates existing object completion and meter/summary without rebuild. Add trims nonempty label, permits duplicates and adds unchecked item, rebuilding rows. Reset unchecks every current item including added ones, not restore original length. No real event, food preparation, invitations, purchase or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
