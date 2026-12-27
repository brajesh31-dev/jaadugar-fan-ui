# Study Bookmarks: native DOM API

[Source](index.html) · [Runtime](study-bookmarks.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#title` | input; value=Sky study; maxlength=40 | read trimmed sample label on Add |
| `#page` | input; type=number; min=1; max=200; value=12 | read integer model page |
| `#add` | button; no declared attributes | click: append valid bookmark |
| `#export` | button; no declared attributes | click: local JSON snapshot request |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#bookmarks` (div)
- `#status` (p) role=status

Private array stores trimmed nonempty label and integer page1–200. Adds append, including duplicates, while display sorts numeric page ascending copy. Remove uses object identity; count includes duplicate records. Existing explicit JSON download serializes sorted local array with n/p keys, even empty. No real study record, account, online book or automatic sharing.

Blank page becomes0 invalid; invalid labels/pages redraw unchanged. Input remains after Add, enabling repeated records. Numeric sort stable for same page; removal identity only. Existing export would include deliberately entered local content, no private data or external action. No file generated.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
