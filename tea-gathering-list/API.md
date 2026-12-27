# Tea Gathering List: native DOM API

[Source](index.html) · [Runtime](tea-gathering-list.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#item` | input; value=Manuscript; maxlength=40 | read trimmed fictional label on Add |
| `#add` | button; no declared attributes | click: append unchecked item |
| `#reset` | button; no declared attributes | click: uncheck all current items |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#items` (div)
- `#progress` (progress)
- `#status` (p) role=status

Private array starts three fictional checklist labels (cups/paper cards/felt mats), all unchecked. Each checkbox change updates existing object completion and meter/summary without rebuild. Add trims nonempty label, permits duplicates and adds unchecked item, rebuilding rows. Reset unchecks every current item including added ones, not restore original length. No real event, food preparation, invitations, purchase or booking.

Add does not clear text; empty trimmed ignored, repeated names allowed. Reset only changes completion values, retains original/additional labels and list count. Meter max total length not fixed initial three. No real preparation guidance, task assignment, event notification or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
