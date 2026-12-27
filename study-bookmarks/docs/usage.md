# Study Bookmarks: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Enter Paper record page40, Add. Set page5 and Add:2 BOOKMARKS, earlier page first. Remove first row leaves page40. Enter page0 and Add ignored. No download performed.

## Exact native interaction walkthrough

1. Fill `#title` to `Paper record`. Expect `#summary` text = `0 BOOKMARKS`.
2. Fill `#page` to `40`. Expect `#summary` text = `0 BOOKMARKS`.
3. Click `#add`. Expect `#summary` text = `1 BOOKMARKS`.
4. Fill `#page` to `5`. Expect `#summary` text = `1 BOOKMARKS`.
5. Click `#add`. Expect `#summary` text = `2 BOOKMARKS`; `#bookmarks .card:first-child strong` text = `Paper record · p. 5`.
6. Click `#bookmarks .card:first-child button`. Expect `#summary` text = `1 BOOKMARKS`; `#bookmarks .card strong` text = `Paper record · p. 40`.
7. Fill `#page` to `0`. Expect `#summary` text = `1 BOOKMARKS`.
8. Click `#add`. Expect `#summary` text = `1 BOOKMARKS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Blank page becomes0 invalid; invalid labels/pages redraw unchanged. Input remains after Add, enabling repeated records. Numeric sort stable for same page; removal identity only. Existing export would include deliberately entered local content, no private data or external action. No file generated.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
