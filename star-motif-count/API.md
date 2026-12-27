# Star Motif Count: native DOM API

[Source](index.html) · [Runtime](star-motif-count.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#stars` | input; type=range; min=0; max=12; value=5 | input: decorative star count |
| `#moons` | input; type=range; min=0; max=12; value=3 | input: decorative moon count |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#sky` (div)
- `#status` (p) role=status

Two native ranges0–12 for decorative stars and moons. Draw n=a+b spans, stars first and moons second. Summary total motifs and rounded star fraction percent; if zero total, 0% rather than division by zero. Default5 stars/3 moons:8 motifs, round62.5 to63%. No astronomy, real observations, sky prediction, navigation or scientific inference.

Percent rounded to whole number, count exact. Empty collection yields no spans, 0% explicit convention not undefined display. No real celestial count, speed, time, coordinates or weather. No export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
