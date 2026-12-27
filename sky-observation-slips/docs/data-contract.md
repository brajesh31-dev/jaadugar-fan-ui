# Sky Observation Slips: actual DOM state and data contract

[Implementation](../sky-observation-slips.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#day` | select; no declared attributes | read fictional weekday on Record |
| `#sky` | select; no declared attributes | read decorative category on Record |
| `#record` | button; no declared attributes | click: replace key value |
| `#filter` | select; no declared attributes | change: filter visible categories |

- `#day`: Monday (`Monday`), Tuesday (`Tuesday`), Wednesday (`Wednesday`), Thursday (`Thursday`)
- `#sky`: Clear (`Clear`), Cloudy (`Cloudy`), Overcast (`Overcast`)
- `#filter`: All (`All`), Clear (`Clear`), Cloudy (`Cloudy`), Overcast (`Overcast`)

## Declared outputs

- `#summary` (span)
- `#days` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private object maps four fixed weekday labels to chosen decorative sky category Clear/Cloudy/Overcast. Record overwrites any prior value for same day; filter matches category or All. Summary counts visible filtered rows, not number of Record actions or total hidden entries. Object key insertion order preserves first-recorded order; overwriting does not move key. No actual weather data, forecast, date or observation service.

## Edge behavior

Overwrite by key, no duplicate row for same day. Filter can hide newly recorded row without losing it; All reveals total. There is no remove, reset except reload, actual weather/date source, or export. Categories purely fictional labels, not forecasts.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
