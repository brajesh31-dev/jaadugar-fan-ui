# Testing Cloud Print Count

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test cloud-print-count/tests/contract.test.cjs
TEST_ONLY=cloud-print-count node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. click `#add` → `#summary` text `1 PRINTS`.
2. select `#shape` with `Wispy` → `#summary` text `1 PRINTS`.
3. click `#add` → `#summary` text `2 PRINTS`.
4. click `#undo` → `#summary` text `1 PRINTS`.

Native shape select and actions, per-category count text alongside unlabeled progress indicators; summary totals prints.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
