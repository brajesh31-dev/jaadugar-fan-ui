# Felt Symmetry: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Sixteen stamp cells; every click snapshots, fills selected shade and horizontal counterpart when mirror checked. Toggle applies future stamps only; stamping same color still snapshots. Undo restores previous grid. No erase/export or textile production advice.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#felt` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#felt` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](felt-symmetry.js)
