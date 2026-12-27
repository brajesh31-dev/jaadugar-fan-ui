# Integrating Catalog Slips

Proposed strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; actual publication pending, public npm deferred.

Only after actual publication, visibility and authentication are verified:

```sh
npm install @brajesh31-dev/jaadugar-catalog-slips@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](catalog-slips.css) then deferred [classic script](catalog-slips.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#search` | `HTMLInputElement` | type=search |
| `#topic` | `HTMLSelectElement` |  |

Four fixed fictional tuples, title/category/code. Search lowercases but does not trim, matches title only (not category/code); category combines with AND. All clears topic restriction, not search. Result preserves original order; zero matches valid. No real archive search.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
