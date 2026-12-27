# Data contract: Book Cover Proof

Title mirrored literally via textContent, cover ink updates background, trim sets borderColor only (not border style or thickness). Summary is JS string length including spaces, not grapheme count. Empty title valid. No print file, real book production or official mark.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#heading` | `HTMLHeadingElement` |  |
| `#cover` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
