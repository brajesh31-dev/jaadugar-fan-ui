# Felt Swatches

![Existing authorized source illustration](assets/felt-swatches.webp)

Compare three decorative textile colors and count distinct selected swatches.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Three native color wells redraw three swatch cards with uppercase hex and matching border color. Distinct count uses Set of current color strings. Equal colors reduce count but never remove card. No physical dye/material guidance or export.

Three paper cards with colored left border and hex text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](felt-swatches.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=color |
| `#b` | `HTMLInputElement` | type=color |
| `#c` | `HTMLInputElement` | type=color |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#swatches` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-felt-swatches@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
