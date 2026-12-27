# Tea Gathering List

![Original fan-inspired decorative folio illustration](assets/tea-gathering-list.webp)

Organize sample peaceful tea gathering stationery and hospitality items with a checklist.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Private array starts three fictional checklist labels (cups/paper cards/felt mats), all unchecked. Each checkbox change updates existing object completion and meter/summary without rebuild. Add trims nonempty label, permits duplicates and adds unchecked item, rebuilding rows. Reset unchecks every current item including added ones, not restore original length. No real event, food preparation, invitations, purchase or booking.

## Worked interaction

Check first row:1/3 READY. Enter Paper note and Add:1/4 READY, unchecked new item. Add same label again:1/5 READY. Reset gives0/5 and keeps both additional rows. No actual gathering or checklist delivery.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](tea-gathering-list.js), [stylesheet](tea-gathering-list.css) and its source illustration path. This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/jaadugar-tea-gathering-list@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/jaadugar-tea-gathering-list@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
