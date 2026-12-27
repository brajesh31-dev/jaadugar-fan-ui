# Testing Book Cover Proof

Existing [browser harness](../tools/test-components.cjs) includes this chapter at 930/390/320 CSS pixels, source image decode, overflow and page errors. From repo root with the existing browser setup:

```sh
node --test book-cover-proof/tests/contract.test.cjs
TEST_ONLY=book-cover-proof node tools/test-components.cjs
```

Static contract checks exact runtime/art bytes, native IDs/types and fixture structure without browser.

1. fill `#title` with `Sample folio` → `#summary` text `12 TITLE CHARS`.
2. fill `#trim` with `#123456` → `#summary` text `12 TITLE CHARS`.
3. fill `#title` with `` → `#summary` text `0 TITLE CHARS`.

Native title/color labels, text count; current title and colors readable independent of decorative preview.

New source-derived fixture expectations are not a new hosted/browser test result. [Fixture](tests/fixtures/scenario.json) · [Static test](tests/contract.test.cjs)
