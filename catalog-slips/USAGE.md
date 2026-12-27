# Use Catalog Slips

Open [the source demo](index.html) from fresh state with invented inputs only.

1. fill `#search` with `sky` → `#summary` text `1 FOLIOS`.
2. select `#topic` with `Textile` → `#summary` text `0 FOLIOS`.
3. select `#topic` with `All` → `#summary` text `1 FOLIOS`.
4. fill `#search` with `F01` → `#summary` text `0 FOLIOS`.

Four fixed fictional tuples, title/category/code. Search lowercases but does not trim, matches title only (not category/code); category combines with AND. All clears topic restriction, not search. Result preserves original order; zero matches valid. No real archive search.

No real correspondence, records, weather, routes or external actions. [Testing](TESTING.md)
