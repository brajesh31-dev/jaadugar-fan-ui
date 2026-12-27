# Testing Folio Title Tags

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test folio-title-tags/tests/contract.test.cjs
TEST_ONLY=folio-title-tags node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1 TAGS`.
2. click `#add` → `#status` text `Choose a unique title`.
3. named `Remove Cloud notes` → `#summary` text `0 TAGS`.

Native title/category labels and named Remove buttons; redraw may lose focus; text status plus count.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
