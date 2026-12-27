# Integrating Folio Pagination

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-folio-pagination@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](folio-pagination.css) then deferred [classic script](folio-pagination.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#jump` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#go` | `HTMLButtonElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

Total integer1–200; current page bounded above on valid draw. Jump validates integer within total; Prev/Next update closure, disabled at valid bounds. Invalid total only changes page text, leaving previous jump value/nav disabled states stale; if a previously enabled nav is clicked while invalid it can mutate page before next valid draw. Restore valid total before using navigation. Not a real book database.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
