# Folio Title Tags: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Title trimmed and case-insensitive duplicate rejected. Valid Add stores selected category/title in insertion order, updates status Tag added; Remove splices current index, previous status can persist. No file export or actual catalog records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#tags` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tags` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](folio-title-tags.js)
