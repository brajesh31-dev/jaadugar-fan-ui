# Scroll Shelves: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

File Sky on Top twice: Top says Sky, Sky and summary2 SCROLLS. Choose Lower and Stories then File, total3. Undo removes latest Lower entry; Undo again removes one Top duplicate. No real archive or records.

## Exact native interaction walkthrough

1. Click `#add`. Expect `#summary` text = `1 SCROLLS`; `#shelves .card:first-child p` text = `Sky`.
2. Click `#add`. Expect `#shelves .card:first-child p` text = `Sky, Sky`; `#summary` text = `2 SCROLLS`.
3. Select `#shelf` to `Lower`. Expect `#summary` text = `2 SCROLLS`.
4. Select `#topic` to `Stories`. Expect `#summary` text = `2 SCROLLS`.
5. Click `#add`. Expect `#summary` text = `3 SCROLLS`; `#shelves .card:last-child p` text = `Stories`.
6. Click `#undo`. Expect `#shelves .card:last-child p` text = `Empty`; `#summary` text = `2 SCROLLS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Duplicates are independent records, no capacity or global validation beyond native options. Undo removes last global addition, not last item on the current selected shelf; selections remain unchanged. Reload clears list. No download or personal records.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
