# Paper Grid Measure: native DOM API

[Source](index.html) · [Runtime](paper-grid-measure.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#width` | input; type=range; min=1; max=10; value=5 | input: choose horizontal toy cell count |
| `#height` | input; type=range; min=1; max=8; value=3 | input: choose vertical toy cell count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#grid` (svg)
- `#area` (p)
- `#status` (p) role=status

Native width1–10 and height1–8. Creates fixed background rect plus 80 cell rectangles in 10×8 grid, selects colored cells whose indices are below chosen width/height. Area w×h square mock units. This is decorative integer cell counting, not physical paper dimensions, measurement, material calculation, fabrication or engineering.

Native bounds expected, no separate validator. Area counts selected cell indices, not geometric pixels or actual surface. Stroke and gaps do not reduce model count. No export, physical calibration, construction or cutting instructions.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
