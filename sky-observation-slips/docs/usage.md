# Sky Observation Slips: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Record Monday Clear. Change sky to Cloudy and record again: still1 row Monday Cloudy. Choose Tuesday and Record:2 rows. Set filter Clear:0 rows. Set Cloudy:2 rows. No external observation or meteorology.

## Exact native interaction walkthrough

1. Click `#record`. Expect `#summary` text = `1 DAYS`; `#days .card` text = `Monday · Clear`.
2. Select `#sky` to `Cloudy`. Expect `#summary` text = `1 DAYS`.
3. Click `#record`. Expect `#summary` text = `1 DAYS`; `#days .card` text = `Monday · Cloudy`.
4. Select `#day` to `Tuesday`. Expect `#summary` text = `1 DAYS`.
5. Click `#record`. Expect `#summary` text = `2 DAYS`.
6. Select `#filter` to `Clear`. Expect `#summary` text = `0 DAYS`; `#days .card` count = `0`.
7. Select `#filter` to `Cloudy`. Expect `#summary` text = `2 DAYS`.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Overwrite by key, no duplicate row for same day. Filter can hide newly recorded row without losing it; All reveals total. There is no remove, reset except reload, actual weather/date source, or export. Categories purely fictional labels, not forecasts.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
