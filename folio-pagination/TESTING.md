# Testing Folio Pagination

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test folio-pagination/tests/contract.test.cjs
TEST_ONLY=folio-pagination node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#next` → `#page` text `Folio 2 of 24`.
2. fill `#total` with `0` → `#page` text `Invalid page count`.
3. click `#next` → `#page` text `Invalid page count`.
4. fill `#total` with `24` → `#page` text `Folio 3 of 24`.
5. fill `#jump` with `1` → `#page` text `Folio 3 of 24`.
6. click `#go` → `#page` text `Folio 1 of 24`.

Native numeric labels/buttons and visible page text; invalid state display does not guarantee all controls disabled.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
