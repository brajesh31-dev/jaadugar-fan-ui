# Manuscript Archive

![Existing authorized source illustration](assets/manuscript-archive.webp)

Place four illustrated folio types in a three-pocket catalog, label entries and filter or sort by title and topic. Each placement updates the actual portrait index with undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Fixed named franchise roster with four illustrated types, three local pockets. Choose motif, pocket and trimmed title; placing replaces target and snapshots full pocket state, duplicate title allowed. Filter/sort affect index only; occupancy unchanged, Undo restores most recent placement regardless filter. Selection restores focus. Source uses fixed CSS portrait WebP and named franchise runtime, held source-only. No actual persons, records or archive.

Authorized portrait sprite, three pocket cards, filtered text index.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](manuscript-archive.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pocket` | `HTMLSelectElement` |  |
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#place` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pockets` | `HTMLDivElement` |  |
| `#index` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Held source-only because fixed named franchise data and CSS sprite WebP are in runtime; no new registry coordinate. Original source/gallery rights unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
