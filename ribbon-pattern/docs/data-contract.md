# Ribbon Pattern: actual DOM state and data contract

[Implementation](../ribbon-pattern.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | input: choose decorative glyph |
| `#count` | input; type=range; min=2; max=12; value=6 | input: number of repeated glyphs |

- `#pattern`: Diamond (`Diamond`), Dots (`Dots`), Stripe (`Stripe`)

## Declared outputs

- `#summary` (span)
- `#ribbon` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native pattern choice Diamond/Dots/Stripe maps to one symbol, count range2–12 repeats that glyph in exactly n span nodes. Summary count and label. Switching pattern preserves count and rebuilds symbols; no physical craft procedure, real fabric pattern specification or output export.

## Edge behavior

No per-symbol editing, blending, mixed patterns, randomization or persisted designs. Native range supplies bounds. Decorative stripe symbol is a single glyph repeated, not a real weave design. No actual production or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
