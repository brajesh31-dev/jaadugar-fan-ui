# Story Sequence: visual system and customization

[Stylesheet](../story-sequence.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Static row list with strong text and Up button, golden accent. Keep order and disabled state visible, not only color. No visual storytelling asset, music or new animation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed original toy labels, initial pair order differs from goal in first two and last two. Up button swaps row with predecessor, first disabled. Check compares array exact order and sets verdict CORRECT or TRY AGAIN. Move does not recalculate verdict; may remain stale. Reset initial array and clears summary. No actual story output, publication, external assessment or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
