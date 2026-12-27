# Data contract: Folio Title Tags

Title trimmed and case-insensitive duplicate rejected. Valid Add stores selected category/title in insertion order, updates status Tag added; Remove splices current index, previous status can persist. No file export or actual catalog records.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tags` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
