# Folio Pagination: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Total integer1–200; current page bounded above on valid draw. Jump validates integer within total; Prev/Next update closure, disabled at valid bounds. Invalid total only changes page text, leaving previous jump value/nav disabled states stale; if a previously enabled nav is clicked while invalid it can mutate page before next valid draw. Restore valid total before using navigation. Not a real book database.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#jump` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#go` | `HTMLButtonElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLDivElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](folio-pagination.js)
