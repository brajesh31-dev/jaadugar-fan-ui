# Story Sequence: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Check fresh puzzle gives TRY AGAIN. Move second row up and fourth row up, Check CORRECT. Move second row up again, old CORRECT still appears until Check, then TRY AGAIN. Reset clears summary.

## Exact native interaction walkthrough

1. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
2. Click `#story .row:nth-child(2) button`. Expect `#summary` text = `TRY AGAIN`.
3. Click `#story .row:nth-child(4) button`. Expect `#summary` text = `TRY AGAIN`.
4. Click `#check`. Expect `#summary` text = `CORRECT`.
5. Click `#story .row:nth-child(2) button`. Expect `#summary` text = `CORRECT`.
6. Click `#check`. Expect `#summary` text = `TRY AGAIN`.
7. Click `#reset`. Expect `#summary` text = ``; `#story .row:first-child button` disabled = `True`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Native first-row disabled guard is the only boundary before swapping; do not bypass. No undo beyond moving back or reset. Check does not track actual activity or correctness outside the fixed toy sequence. No export or real event invitation.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
