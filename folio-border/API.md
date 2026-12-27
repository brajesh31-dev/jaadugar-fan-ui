# Folio Border: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Thickness 1–12, style double/solid/dashed and ink set inline CSS border shorthand. Summary width/style uppercased, not color. Decorative CSS proof only, no physical printing specifications.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#ink` | `HTMLInputElement` | type=color |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](folio-border.js)
