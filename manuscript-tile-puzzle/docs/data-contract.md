# Manuscript Tile Puzzle: actual DOM state and data contract

[Implementation](../manuscript-tile-puzzle.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#check` | button; no declared attributes | click: compare current numeric order |
| `#reset` | button; no declared attributes | click: restore initial puzzle/clear verdict |

No native select options.

## Declared outputs

- `#summary` (span)
- `#tiles` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed array2,1,4,3, selected index initially−1. First click marks position with aria-pressed; second swaps that index and chosen second index then clears selection, even if same index. Check compares exact1,2,3,4 and writes verdict; subsequent swaps do not clear old verdict. Reset restores exact initial arrangement, clears selection and summary. No randomization, move tally or actual print puzzle export.

## Edge behavior

Click same selected position twice deselects without changing numbers. Check may be performed while selection active; it checks array only. Stale verdict after later swap is expected, not proof of current solved state. Reset fixed original array. No actual document or credential.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
