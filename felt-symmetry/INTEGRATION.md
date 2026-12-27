# Integrating Felt Symmetry

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after actual publication, visibility and authentication are verified:

```sh
npm install @brajesh31-dev/jaadugar-felt-symmetry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](felt-symmetry.css) then deferred [classic script](felt-symmetry.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#felt` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Sixteen stamp cells; every click snapshots, fills selected shade and horizontal counterpart when mirror checked. Toggle applies future stamps only; stamping same color still snapshots. Undo restores previous grid. No erase/export or textile production advice.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
