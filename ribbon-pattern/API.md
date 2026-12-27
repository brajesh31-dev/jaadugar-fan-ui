# Ribbon Pattern: native DOM API

[Source](index.html) · [Runtime](ribbon-pattern.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#pattern` | select; no declared attributes | input: choose decorative glyph |
| `#count` | input; type=range; min=2; max=12; value=6 | input: number of repeated glyphs |

- `#pattern`: Diamond (`Diamond`), Dots (`Dots`), Stripe (`Stripe`)

Declared output nodes:

- `#summary` (span)
- `#ribbon` (div)
- `#status` (p) role=status

Native pattern choice Diamond/Dots/Stripe maps to one symbol, count range2–12 repeats that glyph in exactly n span nodes. Summary count and label. Switching pattern preserves count and rebuilds symbols; no physical craft procedure, real fabric pattern specification or output export.

No per-symbol editing, blending, mixed patterns, randomization or persisted designs. Native range supplies bounds. Decorative stripe symbol is a single glyph repeated, not a real weave design. No actual production or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
