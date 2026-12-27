# Integrating Felt Swatches

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-felt-swatches@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](felt-swatches.css) then deferred [classic script](felt-swatches.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=color |
| `#b` | `HTMLInputElement` | type=color |
| `#c` | `HTMLInputElement` | type=color |

Three native color wells redraw three swatch cards with uppercase hex and matching border color. Distinct count uses Set of current color strings. Equal colors reduce count but never remove card. No physical dye/material guidance or export.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
