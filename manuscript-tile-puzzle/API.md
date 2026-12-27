# Manuscript Tile Puzzle: native DOM API

[Source](index.html) · [Runtime](manuscript-tile-puzzle.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current numeric order |
| `#reset` | button; no declared attributes | click: restore initial puzzle/clear verdict |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

Fixed array2,1,4,3, selected index initially−1. First click marks position with aria-pressed; second swaps that index and chosen second index then clears selection, even if same index. Check compares exact1,2,3,4 and writes verdict; subsequent swaps do not clear old verdict. Reset restores exact initial arrangement, clears selection and summary. No randomization, move tally or actual print puzzle export.

Click same selected position twice deselects without changing numbers. Check may be performed while selection active; it checks array only. Stale verdict after later swap is expected, not proof of current solved state. Reset fixed original array. No actual document or credential.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
