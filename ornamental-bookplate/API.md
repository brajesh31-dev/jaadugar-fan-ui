# Ornamental Bookplate: native DOM API

[Source](index.html) · [Runtime](ornamental-bookplate.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#text` | input; maxlength=3; value=ST | input: uppercase decorative initials |
| `#shape` | select; no declared attributes | input: choose fixed shape |
| `#ink` | input; type=color; value=#476f8f | input: shape fill |

- `#shape`: Circle (`Circle`), Diamond (`Diamond`), Square (`Square`)

Declared output nodes:

- `#summary` (span)
- `#plate` (svg)
- `#status` (p) role=status

Existing SVG rebuilds one fixed decorative frame rect, selected Circle/Diamond/Square geometric center, and separate text. Native letters uppercased via JS and set as textContent. Ink affects shape fill; text remains pale. Summary chosen shape and initials. No export, actual book ownership certification, official seal, signature or credential.

Uppercase can expand Unicode strings despite native maxlength3; no trim or nonempty check. Blank allowed. Count of rects includes background frame, do not mistake it for additional motif. Digital ornament only, no valid signature or official document.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
