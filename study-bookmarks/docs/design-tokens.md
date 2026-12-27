# Study Bookmarks: visual system and customization

[Stylesheet](../study-bookmarks.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Card rows with label and page number, named Remove, text summary and explicit download. Preserve line wrapping and row context for duplicate buttons. No real library state or book artwork output.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private array stores trimmed nonempty label and integer page1–200. Adds append, including duplicates, while display sorts numeric page ascending copy. Remove uses object identity; count includes duplicate records. Existing explicit JSON download serializes sorted local array with n/p keys, even empty. No real study record, account, online book or automatic sharing.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
