# Decorative Bearing Card

![Existing authorized source illustration](assets/decorative-bearing-card.webp)

Rotate an ornamental compass needle and display the directional label, not real navigation.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Mock range changes ornamental SVG orientation and associated fictional direction label. No actual bearing, navigation, targeting, route, compass data or practical use. No recording/export.

Circular ornamental diagram with rotating shape and text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](decorative-bearing-card.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#dial` | `SVGSVGElement` | aria-label=Decorative compass print |
| `#dir` | `HTMLParagraphElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-decorative-bearing-card@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
