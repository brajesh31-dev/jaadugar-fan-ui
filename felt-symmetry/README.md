# Felt Symmetry

![Existing authorized source illustration](assets/felt-symmetry.webp)

Stamp a decorative symmetrical felt print grid, mirror horizontally and undo.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Sixteen stamp cells; every click snapshots, fills selected shade and horizontal counterpart when mirror checked. Toggle applies future stamps only; stamping same color still snapshots. Undo restores previous grid. No erase/export or textile production advice.

4×4 decorative stamp grid with literal cell labels and total.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](felt-symmetry.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#felt` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#felt` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-felt-symmetry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
