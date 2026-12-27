# Testing Decorative Bearing Card

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test decorative-bearing-card/tests/contract.test.cjs
TEST_ONLY=decorative-bearing-card node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#angle` with `90` → `#dir` text `E · 90°`.
2. fill `#angle` with `180` → `#dir` text `S · 180°`.
3. fill `#angle` with `0` → `#dir` text `N · 0°`.

Native labelled slider and textual mock label, not relying on arrow alone.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
