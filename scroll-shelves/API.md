# Scroll Shelves: native DOM API

[Source](index.html) · [Runtime](scroll-shelves.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#topic` | select; no declared attributes | read topic on File |
| `#shelf` | select; no declared attributes | read selected shelf on File |
| `#add` | button; no declared attributes | click: append local pair |
| `#undo` | button; no declared attributes | click: remove latest addition |

- `#topic`: Sky (`Sky`), Patterns (`Patterns`), Stories (`Stories`)
- `#shelf`: Top (`Top`), Middle (`Middle`), Lower (`Lower`)

Declared output nodes:

- `#summary` (span)
- `#shelves` (div)
- `#status` (p) role=status

Private ordered list of topic/shelf pairs. Add appends current native selects, duplicates allowed. Three fixed shelf cards filter current entries by shelf and join topic labels, or Empty. Summary total stored scrolls; Undo pops latest added record across all shelves. No actual library or inventory service.

Duplicates are independent records, no capacity or global validation beyond native options. Undo removes last global addition, not last item on the current selected shelf; selections remain unchanged. Reload clears list. No download or personal records.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
