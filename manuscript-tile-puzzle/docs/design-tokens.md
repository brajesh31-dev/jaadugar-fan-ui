# Manuscript Tile Puzzle: visual system and customization

[Stylesheet](../manuscript-tile-puzzle.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Two-column square buttons with visible numbers 23px and common aria-pressed visual style. Preserve textual positions and current selection state. No actual printing or art output.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed array2,1,4,3, selected index initially−1. First click marks position with aria-pressed; second swaps that index and chosen second index then clears selection, even if same index. Check compares exact1,2,3,4 and writes verdict; subsequent swaps do not clear old verdict. Reset restores exact initial arrangement, clears selection and summary. No randomization, move tally or actual print puzzle export.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
