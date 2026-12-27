# Paper Grid Measure: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default width5 height3 gives15 square mock units. Set width7 →21, height4 →28. Set both to1 →1. Total SVG rects remains81 including background.

## Exact native interaction walkthrough

1. Fill `#width` to `7`. Expect `#area` text = `21 square mock units`.
2. Fill `#height` to `4`. Expect `#area` text = `28 square mock units`; `#grid rect` count = `81`.
3. Fill `#width` to `1`. Expect `#area` text = `4 square mock units`.
4. Fill `#height` to `1`. Expect `#area` text = `1 square mock units`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native bounds expected, no separate validator. Area counts selected cell indices, not geometric pixels or actual surface. Stroke and gaps do not reduce model count. No export, physical calibration, construction or cutting instructions.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
