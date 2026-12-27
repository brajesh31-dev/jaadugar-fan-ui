# Scroll Shelves: visual system and customization

[Stylesheet](../scroll-shelves.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three static card shelves with textual topic lists, blue accent and paper panel. Preserve headings and Empty marker, summary total; no actual storage, physical shelving instruction or diagram.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private ordered list of topic/shelf pairs. Add appends current native selects, duplicates allowed. Three fixed shelf cards filter current entries by shelf and join topic labels, or Empty. Summary total stored scrolls; Undo pops latest added record across all shelves. No actual library or inventory service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
