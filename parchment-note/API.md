# Parchment Note: native DOM API

[Source](index.html) · [Runtime](parchment-note.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#name` | input; value=A story for tomorrow; maxlength=50 | input: mirror note title |
| `#text` | textarea; maxlength=300 | input: mirror body and length |
| `#export` | button; no declared attributes | click: existing local plaintext request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#note` (div)
- `#title` (h2)
- `#body` (p)
- `#status` (p) role=status

Title and note body mirrored raw textContent. Summary is JS string length of body (UTF-16 code units), not words or grapheme count. Native max length applies ordinary editing. Existing explicit local plaintext download concatenates title + newline + body, no markup, remote storage, delivery or actual note sent.

Title not counted. Empty text valid and no readiness validation. Whitespace and line breaks retained, UTF-16 count may exceed visible graphemes for some Unicode. Existing plaintext file would contain entered local content only; no export created. No remote communication.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
