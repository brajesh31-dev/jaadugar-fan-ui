# Book Cover Proof: native DOM contract

Existing selectors, native event handlers and observed DOM outputs form the source interface, not a runtime class or JS SDK.

Title mirrored literally via textContent, cover ink updates background, trim sets borderColor only (not border style or thickness). Summary is JS string length including spaces, not grapheme count. Empty title valid. No print file, real book production or official mark.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=50 |
| `#ink` | `HTMLInputElement` | type=color |
| `#trim` | `HTMLInputElement` | type=color |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#heading` | `HTMLHeadingElement` |  |
| `#cover` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw can replace children. Property assignment alone does not dispatch the wired native event; use the actual input/change/click handler. Document-wide IDs require independent document isolation.

[Machine-readable contract](contracts/component.json) · [Native source-only type map](types/component.d.ts) · [Script](book-cover-proof.js)
