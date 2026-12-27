# Testing Folio Border

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test folio-border/tests/contract.test.cjs
TEST_ONLY=folio-border node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#width` with `8` → `#summary` text `8 PX · DOUBLE`.
2. select `#style` with `dashed` → `#summary` text `8 PX · DASHED`.
3. fill `#ink` with `#123456` → `#summary` text `8 PX · DASHED`.

Native range/select/color labels, numerical/style text readable; no color-only state.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
