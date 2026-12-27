# Integrating Folio Title Tags

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-folio-title-tags@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](folio-title-tags.css) then deferred [classic script](folio-title-tags.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#tags` | `HTMLDivElement` |  |

Title trimmed and case-insensitive duplicate rejected. Valid Add stores selected category/title in insertion order, updates status Tag added; Remove splices current index, previous status can persist. No file export or actual catalog records.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
