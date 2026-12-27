# Manuscript Archive: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Fixed named franchise roster with four illustrated types, three local pockets. Choose motif, pocket and trimmed title; placing replaces target and snapshots full pocket state, duplicate title allowed. Filter/sort affect index only; occupancy unchanged, Undo restores most recent placement regardless filter. Selection restores focus. Source uses fixed CSS portrait WebP and named franchise runtime, held source-only. No actual persons, records or archive.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pocket` | `HTMLSelectElement` |  |
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#place` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pockets` | `HTMLDivElement` |  |
| `#index` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](manuscript-archive.js)
