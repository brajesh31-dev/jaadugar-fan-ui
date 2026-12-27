# Horizon Cutout

![Existing authorized source illustration](assets/horizon-cutout.webp)

Adjust fictional paper horizon heights and compare the difference on a decorative landscape diagram.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Two sliders change decorative hill curve heights and text absolute difference in fictional units. This is ornamental SVG geometry only, no terrain, geography, measured distance, navigation or practical field guidance. No export.

Two stylized overlapping curves and fixed background; separate difference text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](horizon-cutout.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=10, max=100 |
| `#b` | `HTMLInputElement` | type=range, min=10, max=100 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#horizon` | `SVGSVGElement` | aria-label=Decorative paper hills |
| `#diff` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-horizon-cutout@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
