# Data contract: Manuscript Archive

Fixed named franchise roster with four illustrated types, three local pockets. Choose motif, pocket and trimmed title; placing replaces target and snapshots full pocket state, duplicate title allowed. Filter/sort affect index only; occupancy unchanged, Undo restores most recent placement regardless filter. Selection restores focus. Source uses fixed CSS portrait WebP and named franchise runtime, held source-only. No actual persons, records or archive.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pockets` | `HTMLDivElement` |  |
| `#index` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
