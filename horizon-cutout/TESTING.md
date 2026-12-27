# Testing Horizon Cutout

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test horizon-cutout/tests/contract.test.cjs
TEST_ONLY=horizon-cutout node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#a` with `65` → `#diff` text `0 mock units apart`.
2. fill `#b` with `50` → `#diff` text `15 mock units apart`.
3. fill `#a` with `50` → `#diff` text `0 mock units apart`.

Labelled ranges, textual difference independent of silhouette color.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
