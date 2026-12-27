# Scroll Shelves: actual DOM state and data contract

[Implementation](../scroll-shelves.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#topic` | select; no declared attributes | read topic on File |
| `#shelf` | select; no declared attributes | read selected shelf on File |
| `#add` | button; no declared attributes | click: append local pair |
| `#undo` | button; no declared attributes | click: remove latest addition |

- `#topic`: Sky (`Sky`), Patterns (`Patterns`), Stories (`Stories`)
- `#shelf`: Top (`Top`), Middle (`Middle`), Lower (`Lower`)

## Declared outputs

- `#summary` (span)
- `#shelves` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private ordered list of topic/shelf pairs. Add appends current native selects, duplicates allowed. Three fixed shelf cards filter current entries by shelf and join topic labels, or Empty. Summary total stored scrolls; Undo pops latest added record across all shelves. No actual library or inventory service.

## Edge behavior

Duplicates are independent records, no capacity or global validation beyond native options. Undo removes last global addition, not last item on the current selected shelf; selections remain unchanged. Reload clears list. No download or personal records.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
