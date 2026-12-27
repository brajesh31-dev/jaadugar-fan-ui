# Paper Grid Measure: actual DOM state and data contract

[Implementation](../paper-grid-measure.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#width` | input; type=range; min=1; max=10; value=5 | input: choose horizontal toy cell count |
| `#height` | input; type=range; min=1; max=8; value=3 | input: choose vertical toy cell count |

No native select options.

## Declared outputs

- `#summary` (span)
- `#grid` (svg)
- `#area` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Native width1–10 and height1–8. Creates fixed background rect plus 80 cell rectangles in 10×8 grid, selects colored cells whose indices are below chosen width/height. Area w×h square mock units. This is decorative integer cell counting, not physical paper dimensions, measurement, material calculation, fabrication or engineering.

## Edge behavior

Native bounds expected, no separate validator. Area counts selected cell indices, not geometric pixels or actual surface. Stroke and gaps do not reduce model count. No export, physical calibration, construction or cutting instructions.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
