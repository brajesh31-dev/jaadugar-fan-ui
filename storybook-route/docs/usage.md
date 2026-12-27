# Storybook Route: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Add default Garden5 mock units. Change place Library and units7, Add: total12. Set units0, Add ignored (total12). Undo latest returns5. Undo again empty.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `5 MOCK UNITS`; `#route .card` text = `1. Garden · 5 story units`.
2. Select `#place` to `Library`. Expect `#summary` text = `5 MOCK UNITS`.
3. Fill `#units` to `7`. Expect `#summary` text = `5 MOCK UNITS`.
4. Click `#add`. Expect `#summary` text = `12 MOCK UNITS`.
5. Fill `#units` to `0`. Expect `#summary` text = `12 MOCK UNITS`.
6. Click `#add`. Expect `#summary` text = `12 MOCK UNITS`.
7. Click `#undo`. Expect `#summary` text = `5 MOCK UNITS`.
8. Click `#undo`. Expect `#summary` text = `0 MOCK UNITS`; `#undo` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank number coerces zero and invalid, invalid Add silently redraws unchanged. Duplicate places allowed with same/different toy units. Undo removes latest appended entry, not chosen place. No save, actual travel or route algorithm. Reload empty.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
