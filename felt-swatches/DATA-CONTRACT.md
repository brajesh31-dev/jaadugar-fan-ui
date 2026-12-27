# Data contract: Felt Swatches

Three native color wells redraw three swatch cards with uppercase hex and matching border color. Distinct count uses Set of current color strings. Equal colors reduce count but never remove card. No physical dye/material guidance or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#swatches` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
