# Star Motif Count: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set stars0, 3 motifs 0% stars. Set moons0, zero motifs 0%. Set stars4, 4 motifs 100%. Set moons4,8 motifs50%. Reload defaults.

## Exact native interaction walkthrough

1. Fill `#stars` to `0`. Expect `#summary` text = `3 MOTIFS · 0% STARS`; `#sky span` count = `3`.
2. Fill `#moons` to `0`. Expect `#summary` text = `0 MOTIFS · 0% STARS`; `#sky span` count = `0`.
3. Fill `#stars` to `4`. Expect `#summary` text = `4 MOTIFS · 100% STARS`.
4. Fill `#moons` to `4`. Expect `#summary` text = `8 MOTIFS · 50% STARS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Percent rounded to whole number, count exact. Empty collection yields no spans, 0% explicit convention not undefined display. No real celestial count, speed, time, coordinates or weather. No export.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
