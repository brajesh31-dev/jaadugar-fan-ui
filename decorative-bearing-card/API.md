# Decorative Bearing Card: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Mock range changes ornamental SVG orientation and associated fictional direction label. No actual bearing, navigation, targeting, route, compass data or practical use. No recording/export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#dial` | `SVGSVGElement` | aria-label=Decorative compass print |
| `#dir` | `HTMLParagraphElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](decorative-bearing-card.js)
