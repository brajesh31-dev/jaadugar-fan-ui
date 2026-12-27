# Tea Gathering List: actual DOM state and data contract

[Implementation](../tea-gathering-list.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#item` | input; value=Manuscript; maxlength=40 | read trimmed fictional label on Add |
| `#add` | button; no declared attributes | click: append unchecked item |
| `#reset` | button; no declared attributes | click: uncheck all current items |

No native select options.

## Declared outputs

- `#summary` (span)
- `#items` (div)
- `#progress` (progress)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private array starts three fictional checklist labels (cups/paper cards/felt mats), all unchecked. Each checkbox change updates existing object completion and meter/summary without rebuild. Add trims nonempty label, permits duplicates and adds unchecked item, rebuilding rows. Reset unchecks every current item including added ones, not restore original length. No real event, food preparation, invitations, purchase or booking.

## Edge behavior

Add does not clear text; empty trimmed ignored, repeated names allowed. Reset only changes completion values, retains original/additional labels and list count. Meter max total length not fixed initial three. No real preparation guidance, task assignment, event notification or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
