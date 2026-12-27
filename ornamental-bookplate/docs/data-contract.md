# Ornamental Bookplate: actual DOM state and data contract

[Implementation](../ornamental-bookplate.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#text` | input; maxlength=3; value=ST | input: uppercase decorative initials |
| `#shape` | select; no declared attributes | input: choose fixed shape |
| `#ink` | input; type=color; value=#476f8f | input: shape fill |

- `#shape`: Circle (`Circle`), Diamond (`Diamond`), Square (`Square`)

## Declared outputs

- `#summary` (span)
- `#plate` (svg)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Existing SVG rebuilds one fixed decorative frame rect, selected Circle/Diamond/Square geometric center, and separate text. Native letters uppercased via JS and set as textContent. Ink affects shape fill; text remains pale. Summary chosen shape and initials. No export, actual book ownership certification, official seal, signature or credential.

## Edge behavior

Uppercase can expand Unicode strings despite native maxlength3; no trim or nonempty check. Blank allowed. Count of rects includes background frame, do not mistake it for additional motif. Digital ornament only, no valid signature or official document.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
