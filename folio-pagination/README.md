# Folio Pagination

![Existing authorized source illustration](assets/folio-pagination.webp)

Jump to a valid sample manuscript page or step through its numbered folios.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual interaction

Total integer1–200; current page bounded above on valid draw. Jump validates integer within total; Prev/Next update closure, disabled at valid bounds. Invalid total only changes page text, leaving previous jump value/nav disabled states stale; if a previously enabled nav is clicked while invalid it can mutate page before next valid draw. Restore valid total before using navigation. Not a real book database.

Text pagination and native navigation, no external page routing.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](folio-pagination.js) operates on native document-wide selectors. No runtime dependencies, exported API, custom element, persistence or network. Reload restores local state.

## Controls and output

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#jump` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#go` | `HTMLButtonElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#page` | `HTMLDivElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

## Distribution and rights

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-folio-pagination@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate artwork. [LICENSE](LICENSE) · [repository README](../README.md). Fictional paper, print and decorative models only.
