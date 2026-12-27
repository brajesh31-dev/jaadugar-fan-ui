# Story Sequence: actual DOM state and data contract

[Implementation](../story-sequence.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current toy order |
| `#reset` | button; no declared attributes | click: restore initial permutation |

No native select options.

## Declared outputs

- `#summary` (span)
- `#story` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Four fixed original toy labels, initial pair order differs from goal in first two and last two. Up button swaps row with predecessor, first disabled. Check compares array exact order and sets verdict CORRECT or TRY AGAIN. Move does not recalculate verdict; may remain stale. Reset initial array and clears summary. No actual story output, publication, external assessment or booking.

## Edge behavior

Native first-row disabled guard is the only boundary before swapping; do not bypass. No undo beyond moving back or reset. Check does not track actual activity or correctness outside the fixed toy sequence. No export or real event invitation.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
