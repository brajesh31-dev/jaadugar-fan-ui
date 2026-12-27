# Use Book Cover Proof

Open [the source demo](index.html) from fresh state with invented inputs only.

1. fill `#title` with `Sample folio` → `#summary` text `12 TITLE CHARS`.
2. fill `#trim` with `#123456` → `#summary` text `12 TITLE CHARS`.
3. fill `#title` with `` → `#summary` text `0 TITLE CHARS`.

Title mirrored literally via textContent, cover ink updates background, trim sets borderColor only (not border style or thickness). Summary is JS string length including spaces, not grapheme count. Empty title valid. No print file, real book production or official mark.

No real correspondence, records, weather, routes or external actions. [Testing](TESTING.md)
