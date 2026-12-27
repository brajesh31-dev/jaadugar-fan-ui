# Testing Chapter Index

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test chapter-index/tests/contract.test.cjs
TEST_ONLY=chapter-index node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#chapter` text `Evening study`.
2. click `#add` → `#summary` text `4 CHAPTERS`.
3. click `#remove` → `#chapter` text `Stories`.
4. named `Felt` → `#chapter` text `Felt`.

Generated pressed buttons restore focus after selection. Not formal tablist keyboard model; native Tab/button semantics, remove disabled when empty.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
