# Storybook Route: native DOM API

[Source](index.html) · [Runtime](storybook-route.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#place` | select; no declared attributes | read fictional label on Add |
| `#units` | input; type=number; min=1; max=20; value=5 | read whole model units on Add |
| `#add` | button; no declared attributes | click: append valid entry |
| `#undo` | button; no declared attributes | click: pop latest entry |

- `#place`: Garden (`Garden`), Yurt (`Yurt`), Library (`Library`), Meadow (`Meadow`)

Declared output nodes:

- `#summary` (span)
- `#route` (div)
- `#status` (p) role=status

Private ordered fictional place/unit entries. Add appends selected story label and whole toy units1–20 if valid; repeated label allowed. Row number is insertion order, summary sums abstract units. Undo pops latest entry; native disabled when empty. No map, directions, geographic distance, routing, actual travel plan or booking.

Blank number coerces zero and invalid, invalid Add silently redraws unchanged. Duplicate places allowed with same/different toy units. Undo removes latest appended entry, not chosen place. No save, actual travel or route algorithm. Reload empty.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
