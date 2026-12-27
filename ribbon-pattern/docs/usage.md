# Ribbon Pattern: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Default six diamonds. Select Dots →6 DOTS MOTIFS and six circle glyphs. Set count9, summary9 DOTS MOTIFS. Select Stripe, same count and new glyph. Reload defaults.

## Exact native interaction walkthrough

1. Select `#pattern` to `Dots`. Expect `#summary` text = `6 DOTS MOTIFS`; `#ribbon span:first-child` text = `●`.
2. Fill `#count` to `9`. Expect `#summary` text = `9 DOTS MOTIFS`; `#ribbon span` count = `9`.
3. Select `#pattern` to `Stripe`. Expect `#summary` text = `9 STRIPE MOTIFS`; `#ribbon span:first-child` text = `▥`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

No per-symbol editing, blending, mixed patterns, randomization or persisted designs. Native range supplies bounds. Decorative stripe symbol is a single glyph repeated, not a real weave design. No actual production or export.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
