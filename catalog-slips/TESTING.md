# Testing Catalog Slips

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test catalog-slips/tests/contract.test.cjs
TEST_ONLY=catalog-slips node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#search` with `sky` → `#summary` text `1 FOLIOS`.
2. select `#topic` with `Textile` → `#summary` text `0 FOLIOS`.
3. select `#topic` with `All` → `#summary` text `1 FOLIOS`.
4. fill `#search` with `F01` → `#summary` text `0 FOLIOS`.

Native search and topic labels; text cards and count; no clickable record.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
