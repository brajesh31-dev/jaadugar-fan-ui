# Storybook Route: actual DOM state and data contract

[Implementation](../storybook-route.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#place` | select; no declared attributes | read fictional label on Add |
| `#units` | input; type=number; min=1; max=20; value=5 | read whole model units on Add |
| `#add` | button; no declared attributes | click: append valid entry |
| `#undo` | button; no declared attributes | click: pop latest entry |

- `#place`: Garden (`Garden`), Yurt (`Yurt`), Library (`Library`), Meadow (`Meadow`)

## Declared outputs

- `#summary` (span)
- `#route` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private ordered fictional place/unit entries. Add appends selected story label and whole toy units1–20 if valid; repeated label allowed. Row number is insertion order, summary sums abstract units. Undo pops latest entry; native disabled when empty. No map, directions, geographic distance, routing, actual travel plan or booking.

## Edge behavior

Blank number coerces zero and invalid, invalid Add silently redraws unchanged. Duplicate places allowed with same/different toy units. Undo removes latest appended entry, not chosen place. No save, actual travel or route algorithm. Reload empty.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
