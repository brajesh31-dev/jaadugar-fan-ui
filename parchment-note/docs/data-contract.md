# Parchment Note: actual DOM state and data contract

[Implementation](../parchment-note.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#name` | input; value=A story for tomorrow; maxlength=50 | input: mirror note title |
| `#text` | textarea; maxlength=300 | input: mirror body and length |
| `#export` | button; no declared attributes | click: existing local plaintext request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#note` (div)
- `#title` (h2)
- `#body` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Title and note body mirrored raw textContent. Summary is JS string length of body (UTF-16 code units), not words or grapheme count. Native max length applies ordinary editing. Existing explicit local plaintext download concatenates title + newline + body, no markup, remote storage, delivery or actual note sent.

## Edge behavior

Title not counted. Empty text valid and no readiness validation. Whitespace and line breaks retained, UTF-16 count may exceed visible graphemes for some Unicode. Existing plaintext file would contain entered local content only; no export created. No remote communication.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
