# Testing Journey Day Cards

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test journey-day-cards/tests/contract.test.cjs
TEST_ONLY=journey-day-cards node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1 DAYS`.
2. fill `#name` with `Sample folio day` → `#summary` text `1 DAYS`.
3. fill `#date` with `2026-07-01` → `#summary` text `1 DAYS`.
4. click `#add` → `#days .card:first-child strong` text `2026-07-01 · Sample folio day`.
5. named `Remove Sample folio day` → `#summary` text `1 DAYS`.

Native text/date labels and named Remove controls; duplicates require row context, redraw may lose focus.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
