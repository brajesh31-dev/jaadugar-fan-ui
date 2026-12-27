# Sky Observation Slips: visual system and customization

[Stylesheet](../sky-observation-slips.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Paper card stack with readable day/category text and summary. Decorative accent and illustration do not communicate real sky. Keep filter labels and count available with reduced motion.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Private object maps four fixed weekday labels to chosen decorative sky category Clear/Cloudy/Overcast. Record overwrites any prior value for same day; filter matches category or All. Summary counts visible filtered rows, not number of Record actions or total hidden entries. Object key insertion order preserves first-recorded order; overwriting does not move key. No actual weather data, forecast, date or observation service.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
