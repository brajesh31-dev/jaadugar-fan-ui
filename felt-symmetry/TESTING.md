# Testing Felt Symmetry

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test felt-symmetry/tests/contract.test.cjs
TEST_ONLY=felt-symmetry node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. named `Cell 1 blank` → `#summary` text `2 STAMPS`.
2. click `#undo` → `#summary` text `0 STAMPS`.
3. press `#mirror` with `Space` → `#summary` text `0 STAMPS`.
4. named `Cell 1 blank` → `#summary` text `1 STAMPS`.

Generated buttons identify cell/ink and regain focus after clicked redraw. Undo disabled when history empty.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
