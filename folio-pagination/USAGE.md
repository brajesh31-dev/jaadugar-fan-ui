# Use Folio Pagination

Open [the source demo](index.html) from fresh state with invented inputs only.

1. click `#next` → `#page` text `Folio 2 of 24`.
2. fill `#total` with `0` → `#page` text `Invalid page count`.
3. click `#next` → `#page` text `Invalid page count`.
4. fill `#total` with `24` → `#page` text `Folio 3 of 24`.
5. fill `#jump` with `1` → `#page` text `Folio 3 of 24`.
6. click `#go` → `#page` text `Folio 1 of 24`.

Total integer1–200; current page bounded above on valid draw. Jump validates integer within total; Prev/Next update closure, disabled at valid bounds. Invalid total only changes page text, leaving previous jump value/nav disabled states stale; if a previously enabled nav is clicked while invalid it can mutate page before next valid draw. Restore valid total before using navigation. Not a real book database.

No real correspondence, records, weather, routes or external actions. [Testing](TESTING.md)
