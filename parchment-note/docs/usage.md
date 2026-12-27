# Parchment Note: usage and recovery

[Source](../index.html) · [Data contract](data-contract.md) · [Fixture](../tests/fixtures/scenario.json)

## Start with a fresh document

Set title Paper note, body A small card. Summary13 CHARS (including space and punctuation). Set two lines Paper then Card: ten code units including newline. Clear body for0 CHARS. No download executed.

## Exact native interaction walkthrough

1. Fill `#name` to `Paper note`. Expect `#title` text = `Paper note`.
2. Fill `#text` to `A small card.`. Expect `#summary` text = `13 CHARS`; `#body` text = `A small card.`.
3. Fill `#text` to `Paper
Card`. Expect `#summary` text = `10 CHARS`.
4. Fill `#text` to ``. Expect `#summary` text = `0 CHARS`; `#body` text = ``.

These assertions are source-derived targets, not a report of completed browser execution. Reload the standalone page before repeating; page state is ephemeral. For generated children use the current selector after each redraw, rather than cached references.

## Model constraints

Title not counted. Empty text valid and no readiness validation. Whitespace and line breaks retained, UTF-16 count may exceed visible graphemes for some Unicode. Existing plaintext file would contain entered local content only; no export created. No remote communication.

This is a fictional independent manuscript and storybook model interface, not an official product, real service, scientific calibration, weather forecast or navigation tool. Original software and illustration rights remain distinct. No personal data, network requests or durable storage are required for the original interaction. The module is a browser IIFE with document-wide selectors; no exported class, mount API, custom event or event.detail contract exists. Do not enter real records, private or protected text. No real external actions.
