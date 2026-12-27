# Folio Title Tags

![Existing authorized source illustration](assets/folio-title-tags.webp)

Create unique manuscript title tags with category and removal.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Title trimmed and case-insensitive duplicate rejected. Valid Add stores selected category/title in insertion order, updates status Tag added; Remove splices current index, previous status can persist. No file export or actual catalog records.

Paper tag cards show category and title.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](folio-title-tags.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#tags` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tags` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-folio-title-tags@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
