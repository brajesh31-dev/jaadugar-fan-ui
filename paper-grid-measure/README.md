# Paper Grid Measure

![Original fan-inspired decorative folio illustration](assets/paper-grid-measure.webp)

Measure a fictional manuscript rectangle by integer mock units and display its area.

[Usage](docs/usage.md) · [Native API](API.md) · [State and data](docs/data-contract.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md) · [Design tokens](docs/design-tokens.md) · [Troubleshooting](docs/troubleshooting.md)

## Implemented model

Native width1–10 and height1–8. Creates fixed background rect plus 80 cell rectangles in 10×8 grid, selects colored cells whose indices are below chosen width/height. Area w×h square mock units. This is decorative integer cell counting, not physical paper dimensions, measurement, material calculation, fabrication or engineering.

## Worked interaction

Default width5 height3 gives15 square mock units. Set width7 →21, height4 →28. Set both to1 →1. Total SVG rects remains81 including background.

## Integration and rights

Serve the [standalone page](index.html) with the exact [script](paper-grid-measure.js), [stylesheet](paper-grid-measure.css) and its source illustration path. This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. MIT is for original code only ([LICENSE](LICENSE)). Source version and reserved package identity: `@brajesh31-dev/jaadugar-paper-grid-measure@0.1.0`. The verified GitHub code-only v0.1.0 edition preserves original JS/CSS; the illustrated HTML, artwork, neutral SVG and source documentation/examples are excluded. New type-only selector documentation is not automatically shipped. Public npm submission remains deferred; GitHub package and named release verified.

## Verification

[Native contract](contracts/component.json), [type-only selectors](types/component.d.ts), [source-derived scenario](tests/fixtures/scenario.json) and [static test](tests/contract.test.cjs) accompany the original runtime. Static syntax and contract checks are not proof of browser behavior, contrast, accessibility or deployed status. The fixture describes expected actual native actions; browser installation/interaction checks are independent. No original source, artwork or export changed.


## Verified original-code GitHub preview

    npm install @brajesh31-dev/jaadugar-paper-grid-measure@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS only. Compatible independently authorized host markup required. Public npm staging remains deferred. See the [verified inventory](../docs/STAGING-INVENTORY.md).
