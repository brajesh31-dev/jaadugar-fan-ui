# Integrating Journey Day Cards

Verified GitHub strict v0.1.0 exact original JS/CSS plus metadata/software license only. Excludes HTML, artwork, neutral substitutes, source-only types, examples, fixtures and media. Compatible authorized host markup required; GitHub package and named release verified; public npm deferred.

With appropriate GitHub Packages authentication, install the verified version:

```sh
npm install @brajesh31-dev/jaadugar-journey-day-cards@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Use authorized [source markup](index.html) as native ID contract. Load [CSS](journey-day-cards.css) then deferred [classic script](journey-day-cards.js) once after required markup exists. Use independent page/iframe; document-wide selectors cannot isolate duplicate IDs. No import, custom event or runtime public class.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#date` | `HTMLInputElement` | type=date |
| `#add` | `HTMLButtonElement` |  |
| `#days` | `HTMLDivElement` |  |

Record requires trimmed nonempty name and date; appends object, sorted lexically by ISO date. Equal dates and duplicate names allowed, input values retained. Remove targets object identity; invalid silently adds nothing. Fictional story labels only, no actual itinerary/date booking.

Host persistence and real external records are not part of this demo. [API](API.md) · [Data contract](DATA-CONTRACT.md)
