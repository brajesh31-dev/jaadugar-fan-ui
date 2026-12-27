# Chapter Index: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Fixed initial Clouds/Felt/Stories, active index zero. Add trims nonempty name, exact case-sensitive uniqueness, appends and selects; Remove splices active, clamps index; empty No chapters. No persistence or external manuscript.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tabs` | `HTMLDivElement` |  |
| `#chapter` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](chapter-index.js)
