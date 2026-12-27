# Story Sequence: native DOM API

[Source](index.html) · [Runtime](story-sequence.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current toy order |
| `#reset` | button; no declared attributes | click: restore initial permutation |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#story` (div)
- `#status` (p) role=status

Four fixed original toy labels, initial pair order differs from goal in first two and last two. Up button swaps row with predecessor, first disabled. Check compares array exact order and sets verdict CORRECT or TRY AGAIN. Move does not recalculate verdict; may remain stale. Reset initial array and clears summary. No actual story output, publication, external assessment or booking.

Native first-row disabled guard is the only boundary before swapping; do not bypass. No undo beyond moving back or reset. Check does not track actual activity or correctness outside the fixed toy sequence. No export or real event invitation.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
