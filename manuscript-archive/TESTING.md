# Testing Manuscript Archive

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test manuscript-archive/tests/contract.test.cjs
TEST_ONLY=manuscript-archive node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#place` → `#summary` text `1/3 FILED · 1 SHOWN`.
2. select `#filter` with `Geometry` → `#summary` text `1/3 FILED · 0 SHOWN`.
3. select `#filter` with `All topics` → `#summary` text `1/3 FILED · 1 SHOWN`.
4. click `#undo` → `#summary` text `0/3 FILED · 0 SHOWN`.

Generated motif buttons expose accessible name and aria-pressed, focus regained after selection; filter/sort labelled, summary occupancy and shown count distinct.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
