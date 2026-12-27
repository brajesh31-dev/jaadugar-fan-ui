# Folio Border

![Existing authorized source illustration](assets/folio-border.webp)

Adjust decorative manuscript border ink, thickness and CSS style.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Thickness 1–12, style double/solid/dashed and ink set inline CSS border shorthand. Summary width/style uppercased, not color. Decorative CSS proof only, no physical printing specifications.

Border preview changes actual CSS width, style and color.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](folio-border.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#ink` | `HTMLInputElement` | type=color |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#proof` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-folio-border@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
