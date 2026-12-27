# Ornamental Bookplate: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set text ab: summary CIRCLE · AB. Choose Diamond and one polygon plus fixed frame. Choose Square with two rects (one fixed frame, one center shape). Change ink, shape count unaffected. Use neutral letters.

## Exact native interaction walkthrough

1. Fill `#text` to `ab`. Expect `#summary` text = `CIRCLE · AB`; `#plate text` text = `AB`.
2. Select `#shape` to `Diamond`. Expect `#summary` text = `DIAMOND · AB`; `#plate polygon` count = `1`.
3. Select `#shape` to `Square`. Expect `#summary` text = `SQUARE · AB`; `#plate rect` count = `2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Uppercase can expand Unicode strings despite native maxlength3; no trim or nonempty check. Blank allowed. Count of rects includes background frame, do not mistake it for additional motif. Digital ornament only, no valid signature or official document.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
