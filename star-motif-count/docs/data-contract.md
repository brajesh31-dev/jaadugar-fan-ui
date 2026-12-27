# Star Motif Count: actual DOM state and data contract

[Implementation](../star-motif-count.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#stars` | input; type=range; min=0; max=12; value=5 | input: decorative star count |
| `#moons` | input; type=range; min=0; max=12; value=3 | input: decorative moon count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#sky` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Two native ranges0–12 for decorative stars and moons. Draw n=a+b spans, stars first and moons second. Summary total motifs and rounded star fraction percent; if zero total, 0% rather than division by zero. Default5 stars/3 moons:8 motifs, round62.5 to63%. No astronomy, real observations, sky prediction, navigation or scientific inference.

## Edge behavior

Percent rounded to whole number, count exact. Empty collection yields no spans, 0% explicit convention not undefined display. No real celestial count, speed, time, coordinates or weather. No export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
