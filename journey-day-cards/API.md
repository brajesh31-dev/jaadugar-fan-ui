# Journey Day Cards: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Record requires trimmed nonempty name and date; appends object, sorted lexically by ISO date. Equal dates and duplicate names allowed, input values retained. Remove targets object identity; invalid silently adds nothing. Fictional story labels only, no actual itinerary/date booking.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#date` | `HTMLInputElement` | type=date |
| `#add` | `HTMLButtonElement` |  |
| `#days` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#days` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](journey-day-cards.js)
