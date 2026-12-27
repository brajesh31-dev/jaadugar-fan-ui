# Sky Observation Slips: native DOM API

[Source](index.html) · [Runtime](sky-observation-slips.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#day` | select; no declared attributes | read fictional weekday on Record |
| `#sky` | select; no declared attributes | read decorative category on Record |
| `#record` | button; no declared attributes | click: replace key value |
| `#filter` | select; no declared attributes | change: filter visible categories |

- `#day`: Monday (`Monday`), Tuesday (`Tuesday`), Wednesday (`Wednesday`), Thursday (`Thursday`)
- `#sky`: Clear (`Clear`), Cloudy (`Cloudy`), Overcast (`Overcast`)
- `#filter`: All (`All`), Clear (`Clear`), Cloudy (`Cloudy`), Overcast (`Overcast`)

Declared output nodes:

- `#summary` (span)
- `#days` (div)
- `#status` (p) role=status

Private object maps four fixed weekday labels to chosen decorative sky category Clear/Cloudy/Overcast. Record overwrites any prior value for same day; filter matches category or All. Summary counts visible filtered rows, not number of Record actions or total hidden entries. Object key insertion order preserves first-recorded order; overwriting does not move key. No actual weather data, forecast, date or observation service.

Overwrite by key, no duplicate row for same day. Filter can hide newly recorded row without losing it; All reveals total. There is no remove, reset except reload, actual weather/date source, or export. Categories purely fictional labels, not forecasts.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
