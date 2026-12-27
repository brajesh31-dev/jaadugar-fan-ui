# Study Bookmarks: actual DOM state and data contract

[Implementation](../study-bookmarks.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#title` | input; value=Sky study; maxlength=40 | read trimmed sample label on Add |
| `#page` | input; type=number; min=1; max=200; value=12 | read integer model page |
| `#add` | button; no declared attributes | click: append valid bookmark |
| `#export` | button; no declared attributes | click: local JSON snapshot request |

No native select options.

## Declared outputs

- `#summary` (span)
- `#bookmarks` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private array stores trimmed nonempty label and integer page1–200. Adds append, including duplicates, while display sorts numeric page ascending copy. Remove uses object identity; count includes duplicate records. Existing explicit JSON download serializes sorted local array with n/p keys, even empty. No real study record, account, online book or automatic sharing.

## Edge behavior

Blank page becomes0 invalid; invalid labels/pages redraw unchanged. Input remains after Add, enabling repeated records. Numeric sort stable for same page; removal identity only. Existing export would include deliberately entered local content, no private data or external action. No file generated.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
