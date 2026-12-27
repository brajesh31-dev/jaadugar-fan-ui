# Horizon Cutout: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Two sliders change decorative hill curve heights and text absolute difference in fictional units. This is ornamental SVG geometry only, no terrain, geography, measured distance, navigation or practical field guidance. No export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=10, max=100 |
| `#b` | `HTMLInputElement` | type=range, min=10, max=100 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#horizon` | `SVGSVGElement` | aria-label=Decorative paper hills |
| `#diff` | `HTMLParagraphElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](horizon-cutout.js)
