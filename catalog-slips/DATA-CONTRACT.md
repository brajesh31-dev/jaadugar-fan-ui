# Data contract: Catalog Slips

Four fixed fictional tuples, title/category/code. Search lowercases but does not trim, matches title only (not category/code); category combines with AND. All clears topic restriction, not search. Result preserves original order; zero matches valid. No real archive search.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#catalog` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
