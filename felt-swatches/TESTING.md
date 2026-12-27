# Testing Felt Swatches

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test felt-swatches/tests/contract.test.cjs
TEST_ONLY=felt-swatches node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#b` with `#476f8f` → `#summary` text `2 DISTINCT INKS`.
2. fill `#c` with `#476f8f` → `#summary` text `1 DISTINCT INKS`.
3. fill `#a` with `#123456` → `#summary` text `2 DISTINCT INKS`.

Native color inputs with named labels; hex and count textual, not relying only on perceived color.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
