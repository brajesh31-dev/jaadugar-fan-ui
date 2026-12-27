# Data contract: Journey Day Cards

Record requires trimmed nonempty name and date; appends object, sorted lexically by ISO date. Equal dates and duplicate names allowed, input values retained. Remove targets object identity; invalid silently adds nothing. Fictional story labels only, no actual itinerary/date booking.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#days` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

State is ephemeral closure/input/DOM. No account, persistent data, real archive record, navigation or scientific/weather service. Shared helper definitions do not imply a wired export. Literal strings are text; reload resets. [Exact source contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
