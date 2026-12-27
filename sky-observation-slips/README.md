# Sky Observation Slips

![Original fan-inspired decorative folio illustration](assets/sky-observation-slips.webp)

Record invented daily sky observations and filter by condition, not actual weather.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private object maps four fixed weekday labels to chosen decorative sky category Clear/Cloudy/Overcast. Record overwrites any prior value for same day; filter matches category or All. Summary counts visible filtered rows, not number of Record actions or total hidden entries. Object key insertion order preserves first-recorded order; overwriting does not move key. No actual weather data, forecast, date or observation service.

## Worked interaction

Record Monday Clear. Change sky to Cloudy and record again: still1 row Monday Cloudy. Choose Tuesday and Record:2 rows. Set filter Clear:0 rows. Set Cloudy:2 rows. No external observation or meteorology.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](sky-observation-slips.js), [stylesheet](sky-observation-slips.css) and its source illustration path. This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/jaadugar-sky-observation-slips@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/jaadugar-sky-observation-slips@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
