# Use Journey Day Cards

Open [the source demo](index.html) from fresh state with invented inputs only.

1. click `#add` → `#summary` text `1 DAYS`.
2. fill `#name` with `Sample folio day` → `#summary` text `1 DAYS`.
3. fill `#date` with `2026-07-01` → `#summary` text `1 DAYS`.
4. click `#add` → `#days .card:first-child strong` text `2026-07-01 · Sample folio day`.
5. named `Remove Sample folio day` → `#summary` text `1 DAYS`.

Record requires trimmed nonempty name and date; appends object, sorted lexically by ISO date. Equal dates and duplicate names allowed, input values retained. Remove targets object identity; invalid silently adds nothing. Fictional story labels only, no actual itinerary/date booking.

No real correspondence, records, weather, routes or external actions. [Testing](TESTING.md)
