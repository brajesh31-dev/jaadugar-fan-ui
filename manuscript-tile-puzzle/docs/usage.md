# Manuscript Tile Puzzle: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check initial TRY AGAIN. Click Position1 then Position2; first pair sorted. Click Position3 then Position4, Check SOLVED. Swap first pair again: previous SOLVED remains until Check returns TRY AGAIN. Reset clears verdict.

## Exact native interaction walkthrough

1. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
2. Click `#tiles button:first-child`. Expect `#tiles button:first-child` attribute = `true`.
3. Click `#tiles button:nth-child(2)`. Expect `#tiles button:first-child` text = `1`; `#tiles button:first-child` attribute = `false`.
4. Click `#tiles button:nth-child(3)`. Expect `#tiles button:nth-child(3)` attribute = `true`.
5. Click `#tiles button:nth-child(4)`. Expect `#tiles button:nth-child(3)` text = `3`.
6. Click `#check`. Expect `#summary` text = `SOLVED`.
7. Click `#tiles button:first-child`. Expect `#summary` text = `SOLVED`.
8. Click `#tiles button:nth-child(2)`. Expect `#summary` text = `SOLVED`.
9. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
10. Click `#reset`. Expect `#summary` text = ``; `#tiles button:first-child` text = `2`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Click same selected position twice deselects without changing numbers. Check may be performed while selection active; it checks array only. Stale verdict after later swap is expected, not proof of current solved state. Reset fixed original array. No actual document or credential.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
