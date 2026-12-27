# Jaadugar: A Witch in Mongolia – Unofficial Fan UI

25 independent, functional manuscript catalog, fictional sky and arithmetic, textile design and storybook travel controls. Inspired by [Jaadugar: A Witch in Mongolia](https://anime-jaadugar.com/en/character/), #6 in [Anime Corner Summer 2026 Anime of the Season](https://animecorner.me/summer-2026-anime-of-the-season-rankings/). This is an unofficial non-endorsed fan project. MIT covers original software only, not anime IP or fan artwork. Original generated fan-inspired art, no official images, frames or copied manga. Historically inspired peaceful scholarship scenes; no depiction of coercion, no practical medical, weather, navigation or hazardous guidance; no actual user data or external actions.

![Existing original source manuscript cover](art/diary-cover.webp)

[Source gallery](https://brajesh31-dev.github.io/jaadugar-fan-ui/) · [Design](DESIGN.md) · [Security](SECURITY.md) · [Contributing](CONTRIBUTING.md)

**25 independent native controls · 26 existing source illustrations · fictional local model · zero runtime dependencies.** These peaceful paper studies demonstrate interaction and arithmetic without offering actual weather, historical scholarship, navigation, targeting, scientific prediction, medical or hazardous guidance.

## Contents

- [Run locally](#run-locally)
- [Components](#components)
- [Worked chapter recipes](#worked-chapter-recipes)
- [Architecture](#architecture)
- [Strict distribution](#strict-distribution)
- [Verification and accessibility](#verification-and-accessibility)
- [Governance](#governance)

## Run locally

Serve the complete authorized checkout on loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080. The gallery filters/searches chapter cards and loads actual independent same-origin iframe previews with standalone links. Search/category changes affect visible cards, not active model state. Selecting another chapter or reloading resets the separate document. Native runtime requires no account, network service, framework or package dependency.

Lapis, terracotta and parchment evoke an illustrated fictional manuscript folio. Art supports rather than substitutes for native interaction and meaningful summaries. The four exact gallery categories:

- Scholarship: 7 controls.
- Sky & arithmetic: 6 controls.
- Textile & print: 6 controls.
- Story & travel: 6 controls.

## Components

The catalogue retains all 25 original source chapters and 26 existing artwork references. Verified public GitHub package identities are listed below; held Manuscript Archive remains in original illustrated source.

| Chapter | Source and existing illustration | Local behavior | Verified GitHub strict v0.1.0 |
|---|---|---|---|
| Scholarship | ![Existing Manuscript Archive illustration](manuscript-archive/assets/manuscript-archive.webp) [Manuscript Archive](manuscript-archive/) | Place four illustrated folio types in a three-pocket catalog, label entries and filter or sort by title and topic. Each placement updates the actual portrait index with undo. | Source-only (fixed WebP/named runtime) |
| Scholarship | ![Existing Catalog Slips illustration](catalog-slips/assets/catalog-slips.webp) [Catalog Slips](catalog-slips/) | Filter a small fictional manuscript catalog by topic and search titles. | @brajesh31-dev/jaadugar-catalog-slips@0.1.0 (GitHub verified) |
| Scholarship | ![Existing Folio Title Tags illustration](folio-title-tags/assets/folio-title-tags.webp) [Folio Title Tags](folio-title-tags/) | Create unique manuscript title tags with category and removal. | @brajesh31-dev/jaadugar-folio-title-tags@0.1.0 (GitHub verified) |
| Scholarship | ![Existing Folio Pagination illustration](folio-pagination/assets/folio-pagination.webp) [Folio Pagination](folio-pagination/) | Jump to a valid sample manuscript page or step through its numbered folios. | @brajesh31-dev/jaadugar-folio-pagination@0.1.0 (GitHub verified) |
| Scholarship | ![Existing Book Cover Proof illustration](book-cover-proof/assets/book-cover-proof.webp) [Book Cover Proof](book-cover-proof/) | Edit sample cover title, actual background ink and border color (not border style). | @brajesh31-dev/jaadugar-book-cover-proof@0.1.0 (GitHub verified) |
| Scholarship | ![Existing Study Bookmarks illustration](study-bookmarks/assets/study-bookmarks.webp) [Study Bookmarks](study-bookmarks/) | Add sample study bookmarks with page number, sort ascending, remove or export. | @brajesh31-dev/jaadugar-study-bookmarks@0.1.0 (GitHub verified) |
| Scholarship | ![Existing Scroll Shelves illustration](scroll-shelves/assets/scroll-shelves.webp) [Scroll Shelves](scroll-shelves/) | Assign sample scroll types to three named study shelves and show catalog amounts. | @brajesh31-dev/jaadugar-scroll-shelves@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Cloud Print Count illustration](cloud-print-count/assets/cloud-print-count.webp) [Cloud Print Count](cloud-print-count/) | Tally three invented decorative cloud print categories and show proportional counts; not weather advice. | @brajesh31-dev/jaadugar-cloud-print-count@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Star Motif Count illustration](star-motif-count/assets/star-motif-count.webp) [Star Motif Count](star-motif-count/) | Adjust the number of decorative paper stars and moons, with total and proportion. | @brajesh31-dev/jaadugar-star-motif-count@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Horizon Cutout illustration](horizon-cutout/assets/horizon-cutout.webp) [Horizon Cutout](horizon-cutout/) | Adjust fictional paper horizon heights and compare the difference on a decorative landscape diagram. | @brajesh31-dev/jaadugar-horizon-cutout@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Sky Observation Slips illustration](sky-observation-slips/assets/sky-observation-slips.webp) [Sky Observation Slips](sky-observation-slips/) | Record invented daily sky observations and filter by condition, not actual weather. | @brajesh31-dev/jaadugar-sky-observation-slips@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Paper Grid Measure illustration](paper-grid-measure/assets/paper-grid-measure.webp) [Paper Grid Measure](paper-grid-measure/) | Measure a fictional manuscript rectangle by integer mock units and display its area. | @brajesh31-dev/jaadugar-paper-grid-measure@0.1.0 (GitHub verified) |
| Sky & arithmetic | ![Existing Decorative Bearing Card illustration](decorative-bearing-card/assets/decorative-bearing-card.webp) [Decorative Bearing Card](decorative-bearing-card/) | Rotate an ornamental compass needle and display the directional label, not real navigation. | @brajesh31-dev/jaadugar-decorative-bearing-card@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Felt Swatches illustration](felt-swatches/assets/felt-swatches.webp) [Felt Swatches](felt-swatches/) | Compare three decorative textile colors and count distinct selected swatches. | @brajesh31-dev/jaadugar-felt-swatches@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Felt Symmetry illustration](felt-symmetry/assets/felt-symmetry.webp) [Felt Symmetry](felt-symmetry/) | Stamp a decorative symmetrical felt print grid, mirror horizontally and undo. | @brajesh31-dev/jaadugar-felt-symmetry@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Ribbon Pattern illustration](ribbon-pattern/assets/ribbon-pattern.webp) [Ribbon Pattern](ribbon-pattern/) | Choose repeating manuscript-edge decorative ribbon motifs and count their tiles. | @brajesh31-dev/jaadugar-ribbon-pattern@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Folio Border illustration](folio-border/assets/folio-border.webp) [Folio Border](folio-border/) | Adjust decorative manuscript border ink, thickness and CSS style. | @brajesh31-dev/jaadugar-folio-border@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Manuscript Tile Puzzle illustration](manuscript-tile-puzzle/assets/manuscript-tile-puzzle.webp) [Manuscript Tile Puzzle](manuscript-tile-puzzle/) | Swap four decorative numeric manuscript tiles to match the sample sequence. | @brajesh31-dev/jaadugar-manuscript-tile-puzzle@0.1.0 (GitHub verified) |
| Textile & print | ![Existing Ornamental Bookplate illustration](ornamental-bookplate/assets/ornamental-bookplate.webp) [Ornamental Bookplate](ornamental-bookplate/) | Compose a fictional bookplate with customizable title, geometric emblem and ink. | @brajesh31-dev/jaadugar-ornamental-bookplate@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Storybook Route illustration](storybook-route/assets/storybook-route.webp) [Storybook Route](storybook-route/) | Append fictional storybook place/unit cards, total invented units, undo last; no navigation/reorder. | @brajesh31-dev/jaadugar-storybook-route@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Tea Gathering List illustration](tea-gathering-list/assets/tea-gathering-list.webp) [Tea Gathering List](tea-gathering-list/) | Organize sample peaceful tea gathering stationery and hospitality items with a checklist. | @brajesh31-dev/jaadugar-tea-gathering-list@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Journey Day Cards illustration](journey-day-cards/assets/journey-day-cards.webp) [Journey Day Cards](journey-day-cards/) | Record fictional story itinerary cards with date and label, sort chronologically and delete. | @brajesh31-dev/jaadugar-journey-day-cards@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Story Sequence illustration](story-sequence/assets/story-sequence.webp) [Story Sequence](story-sequence/) | Order four peaceful fictional story captions and validate their narrative sequence. | @brajesh31-dev/jaadugar-story-sequence@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Parchment Note illustration](parchment-note/assets/parchment-note.webp) [Parchment Note](parchment-note/) | Compose an original fictional note with live title and text rendering and local export. | @brajesh31-dev/jaadugar-parchment-note@0.1.0 (GitHub verified) |
| Story & travel | ![Existing Chapter Index illustration](chapter-index/assets/chapter-index.webp) [Chapter Index](chapter-index/) | Manage local storybook chapter tabs with add, select and remove actions. | @brajesh31-dev/jaadugar-chapter-index@0.1.0 (GitHub verified) |

## Worked chapter recipes

The following source-derived synthetic recipes reflect existing native tests and handlers. They are expected-state instructions, not a newly observed browser pass. No real weather, navigation, targeting, practical science or actual record is represented. No local export action was executed for this documentation audit.

### Manuscript Archive

**Try:** Choose existing Geometry motif via Enter; Place, select Sky motif, pocket option 1, title Afternoon sky; Place, sort Title, filter Geometry; Undo.

**Expected:** Focus returns to Geometry choice; 2/3 FILED · 2 SHOWN, Afternoon sky first; 2/3 FILED · 1 SHOWN; then 1/3 FILED · 1 SHOWN.

**Model boundary:** Three pocket slots, zero-based input/one-based labels; copies snapshot before accepted placement. Filter affects visible index not filled pockets. Fixed atlas and named runtime held source-only. See [source page](manuscript-archive/index.html), [runtime](manuscript-archive/manuscript-archive.js) and [style](manuscript-archive/manuscript-archive.css).

### Catalog Slips

**Try:** Choose topic Sky, then search Evening.

**Expected:** 2 FOLIOS, then 1 FOLIOS.

**Model boundary:** Fixed fictional title/topic list, intersected filters; no search service or real archive. See [source page](catalog-slips/index.html), [runtime](catalog-slips/catalog-slips.js) and [style](catalog-slips/catalog-slips.css).

### Folio Title Tags

**Try:** Add default Cloud notes twice, then remove.

**Expected:** 1 TAGS and unique warning; then 0 TAGS.

**Model boundary:** Reject nonempty duplicate label ignoring case; local category labels only. See [source page](folio-title-tags/index.html), [runtime](folio-title-tags/folio-title-tags.js) and [style](folio-title-tags/folio-title-tags.css).

### Folio Pagination

**Try:** Enter page 17 and Go, then Next.

**Expected:** Folio 17 of 24, then Folio 18 of 24.

**Model boundary:** Fixed 24 sample folios with bounded integer jump, no real publication/pagination service. See [source page](folio-pagination/index.html), [runtime](folio-pagination/folio-pagination.js) and [style](folio-pagination/folio-pagination.css).

### Book Cover Proof

**Try:** Enter Cloud folio and change ink #123456.

**Expected:** Heading Cloud folio; CSS background rgb(18, 52, 86).

**Model boundary:** Title and two digital colors set background and borderColor; border style itself is not edited despite old catalog copy. See [source page](book-cover-proof/index.html), [runtime](book-cover-proof/book-cover-proof.js) and [style](book-cover-proof/book-cover-proof.css).

### Study Bookmarks

**Try:** Add default, add Felt art page 4, then remove.

**Expected:** Felt art sorts first; 1 BOOKMARKS after removal.

**Model boundary:** Mock page integers 1–200; sorted output/optional local JSON, no actual book access, persistence or export run here. See [source page](study-bookmarks/index.html), [runtime](study-bookmarks/study-bookmarks.js) and [style](study-bookmarks/study-bookmarks.css).

### Scroll Shelves

**Try:** Add default, choose Lower and Stories, add, Undo.

**Expected:** 2 SCROLLS, then 1 SCROLLS.

**Model boundary:** A local array of selected topic/shelf cards; Undo pops most recent. No actual inventory. See [source page](scroll-shelves/index.html), [runtime](scroll-shelves/scroll-shelves.js) and [style](scroll-shelves/scroll-shelves.css).

### Cloud Print Count

**Try:** Add default decorative cloud, choose Wispy, add, Undo.

**Expected:** 2 PRINTS, then 1 PRINTS.

**Model boundary:** Counts model shape labels and proportions, not weather observation or prediction. See [source page](cloud-print-count/index.html), [runtime](cloud-print-count/cloud-print-count.js) and [style](cloud-print-count/cloud-print-count.css).

### Star Motif Count

**Try:** Set paper stars to 9.

**Expected:** 12 MOTIFS · 75% STARS and 12 generated spans.

**Model boundary:** Arithmetic over decorative token counts, not astronomy, scientific or sky data. See [source page](star-motif-count/index.html), [runtime](star-motif-count/star-motif-count.js) and [style](star-motif-count/star-motif-count.css).

### Horizon Cutout

**Try:** Set first height 75 and second 30.

**Expected:** 45 mock units apart.

**Model boundary:** Abstract paper landscape difference, not terrain estimation, targeting or real measurement. See [source page](horizon-cutout/index.html), [runtime](horizon-cutout/horizon-cutout.js) and [style](horizon-cutout/horizon-cutout.css).

### Sky Observation Slips

**Try:** Record default, choose Tuesday/Cloudy, record again, filter Cloudy.

**Expected:** 2 DAYS, then 1 DAYS.

**Model boundary:** Day key replaces category, filtered count visible rows only; no weather service. See [source page](sky-observation-slips/index.html), [runtime](sky-observation-slips/sky-observation-slips.js) and [style](sky-observation-slips/sky-observation-slips.css).

### Paper Grid Measure

**Try:** Set width 7 and height 6.

**Expected:** 42 square mock units.

**Model boundary:** Area of invented paper-grid rectangle, not calibrated equipment or real surveying. See [source page](paper-grid-measure/index.html), [runtime](paper-grid-measure/paper-grid-measure.js) and [style](paper-grid-measure/paper-grid-measure.css).

### Decorative Bearing Card

**Try:** Set decorative angle to 90.

**Expected:** E · 90°.

**Model boundary:** Aesthetic needle and directional label within a fictional card; no real navigation, orientation sensor, targeting or guidance. See [source page](decorative-bearing-card/index.html), [runtime](decorative-bearing-card/decorative-bearing-card.js) and [style](decorative-bearing-card/decorative-bearing-card.css).

### Felt Swatches

**Try:** Set second swatch #476f8f.

**Expected:** 2 DISTINCT INKS.

**Model boundary:** Counts distinct digital color strings, not physical dye blending or chemistry. See [source page](felt-swatches/index.html), [runtime](felt-swatches/felt-swatches.js) and [style](felt-swatches/felt-swatches.css).

### Felt Symmetry

**Try:** Select Cell 1 blank, Undo.

**Expected:** 2 STAMPS, then 0 STAMPS.

**Model boundary:** Horizontal mirrored paper-grid stamp and whole-array snapshot; decorative only. See [source page](felt-symmetry/index.html), [runtime](felt-symmetry/felt-symmetry.js) and [style](felt-symmetry/felt-symmetry.css).

### Ribbon Pattern

**Try:** Choose Dots and 10 motifs.

**Expected:** 10 DOTS MOTIFS and 10 generated spans.

**Model boundary:** Repeating decorative print sequence, not real textile process. See [source page](ribbon-pattern/index.html), [runtime](ribbon-pattern/ribbon-pattern.js) and [style](ribbon-pattern/ribbon-pattern.css).

### Folio Border

**Try:** Set width 10 and style solid.

**Expected:** 10 PX · SOLID, CSS borderStyle solid.

**Model boundary:** Unlike Book Cover Proof, this control explicitly edits actual CSS border style. See [source page](folio-border/index.html), [runtime](folio-border/folio-border.js) and [style](folio-border/folio-border.css).

### Manuscript Tile Puzzle

**Try:** Swap positions 1/2, then 3/4, Check.

**Expected:** SOLVED.

**Model boundary:** Fixed four-tile sequence checked after selecting pair swaps; not an external puzzle service. See [source page](manuscript-tile-puzzle/index.html), [runtime](manuscript-tile-puzzle/manuscript-tile-puzzle.js) and [style](manuscript-tile-puzzle/manuscript-tile-puzzle.css).

### Ornamental Bookplate

**Try:** Select Diamond and type SKY.

**Expected:** DIAMOND · SKY, one SVG polygon.

**Model boundary:** Generic decoration and user text; not an official mark, identifier or authenticity proof. See [source page](ornamental-bookplate/index.html), [runtime](ornamental-bookplate/ornamental-bookplate.js) and [style](ornamental-bookplate/ornamental-bookplate.css).

### Storybook Route

**Try:** Add default story location, choose Library and 8 mock units, Add then Undo.

**Expected:** 13 MOCK UNITS, then 5 MOCK UNITS.

**Model boundary:** Append/Undo on fictional story cards, sum bounded integers 1–20. No reorder feature, geographic route, real distance or navigation. See [source page](storybook-route/index.html), [runtime](storybook-route/storybook-route.js) and [style](storybook-route/storybook-route.css).

### Tea Gathering List

**Try:** Check Cups, add default item, Reset.

**Expected:** 1/4 READY, then 0/4 READY.

**Model boundary:** Reset unchecks all records but retains list; not real checklist service or real supplies. See [source page](tea-gathering-list/index.html), [runtime](tea-gathering-list/tea-gathering-list.js) and [style](tea-gathering-list/tea-gathering-list.css).

### Journey Day Cards

**Try:** Add default, then Garden story dated 2026-07-01; Remove.

**Expected:** Garden story first; 1 DAYS after removal.

**Model boundary:** Date sorting of fictional notes, no booking, real itinerary or external calendar. See [source page](journey-day-cards/index.html), [runtime](journey-day-cards/journey-day-cards.js) and [style](journey-day-cards/journey-day-cards.css).

### Story Sequence

**Try:** Check starting list, Up Gather friends, Up Read story; Check.

**Expected:** TRY AGAIN, then CORRECT.

**Model boundary:** Order four synthetic story captions; no copied story or external action. See [source page](story-sequence/index.html), [runtime](story-sequence/story-sequence.js) and [style](story-sequence/story-sequence.css).

### Parchment Note

**Try:** Enter Blue clouds in text field.

**Expected:** Preview Blue clouds, 11 CHARS.

**Model boundary:** Character length in UTF-16 code units; source supports local text file only, no actual sending or export executed by this audit. See [source page](parchment-note/index.html), [runtime](parchment-note/parchment-note.js) and [style](parchment-note/parchment-note.css).

### Chapter Index

**Try:** Add default Evening study, remove current tab, choose Felt.

**Expected:** Evening study active, then 3 CHAPTERS, then Felt active.

**Model boundary:** Exact-case unique title list, clamped active index, tab-selection focus restored. No real file or chapter publishing. See [source page](chapter-index/index.html), [runtime](chapter-index/chapter-index.js) and [style](chapter-index/chapter-index.css).

## Architecture

The source gallery indexes chapters and hosts one same-origin iframe. Each independently functioning page loads a native IIFE and CSS with document-global selectors. This is not an exported factory, custom-element registration or documented CustomEvent API. Keep one compatible widget per document. Local arrays/objects or input-derived state redraw output text, SVG and CSS. Existing user-triggered local export definitions are not external communication, actual scholarly data or book publishing.

```mermaid
flowchart TD
  A["Illustrated source gallery"] --> B["Search and category"]
  B --> C["Independent same-origin iframe"]
  C --> D["Native input and click handlers"]
  D --> E["Fictional local model"]
  E --> F["Text, CSS or decorative SVG"]
  E --> G["Optional local text/JSON download"]
  H["Strict original-code archive"] --> I["Actual installed JS/CSS"]
  I --> J["Compatible synthetic consumer markup"]
  J --> K["Native state and exact response-byte evidence"]
```

Source artwork is separate from the strict code boundary. Independently authorized source markup/art may be test fixtures only, outside package scope. For strict eligible consumers provide native matching IDs and labels before deferred script executes; verify actual installed responses, never source runtime fallback. Read [Architecture](docs/ARCHITECTURE.md) and [Installation](docs/INSTALLATION.md).

## Strict distribution

Audited source baseline 645b058b603531bcff9dc3c484ac0f856ef63849. Original 26 source manifests retain names/version with private guard against accidental publishing. Local source archive test expects illustrated HTML and WebP; it is not the strict original-code gate. No prior release reported in this audited baseline.

Verified GitHub strict v0.1.0 includes 24 generic eligible original JS/CSS pairs plus umbrella. Manuscript Archive is held entirely source-only: CSS uses original fixed illustrated atlas and JS embeds named franchise source data. Original gallery hero, other chapters and artworks remain unchanged; no rewriting for eligibility. Verified individual GitHub names @brajesh31-dev/jaadugar-<slug>@0.1.0; umbrella @brajesh31-dev/jaadugar-fan-ui@0.1.0. Three destination/scope forms imply 25 artifacts each, 75 verified offline variants. Public npm staging deferred.

New archive payload exact audited original JS/CSS plus approved code-focused docs/license/necessary metadata only. Exclude HTML, original artwork, neutral SVG replacements, examples, protected names beyond required identity, new source-side types/media/audio/dependency code. All 25 public GitHub package versions and named prereleases were verified.

With the verified release attachment and its checksum, install only in isolated local consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Check exact manifest exports and actual installed native JS/CSS HTTP paths and byte equality. Consumer owns compatible markup, labels and permitted visual assets. No source fallback, registry upload or declaration of availability from mere local verification. Read [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md) and [Notice](NOTICE.md).

## Verification and accessibility

Original source suite defines 25 native chapter cases at 930, 390 and 320 CSS px (75 cases), plus gallery at those three widths. It checks illustration decode, initial overflow, page errors, actual model state, responsive preview and narrow reduced motion. In authorized development environment with installed Playwright/Chromium:

    node tools/verify-all.cjs
    TEST_ONLY=book-cover-proof,sky-observation-slips node tools/test-components.cjs
    bash tools/verify-pack.sh

Existing source archive verifier expects 26 illustrated local archives, not strict artifact payload. Source, offline strict archive, actual installed browser, Pages and security/advisory and actual package/release status are independent. Counts above describe baseline suite, not a newly observed pass.

Native controls and visible focus, text summaries, disabled/pressed states, responsive layout and reduced motion are useful conventions, not certification. Manuscript Archive restores selected motif focus; Chapter Index restores tab focus; other dynamic redraws need review. No inference that a decorative bearing/sky model reflects real conditions. See [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md).

## Governance

| Guide | Purpose |
|---|---|
| [Architecture](docs/ARCHITECTURE.md), [Installation](docs/INSTALLATION.md) | Native source/host contract |
| [Package inventory](docs/PACKAGES.md), [Release](docs/RELEASE.md) | Exact verified code-only scope and independent verification |
| [Testing](docs/TESTING.md), [Accessibility](docs/ACCESSIBILITY.md) | Native behavior and remaining limits |
| [Security](SECURITY.md), [Privacy](PRIVACY.md) | Private reports and local data boundaries |
| [Design](DESIGN.md), [Notice](NOTICE.md), [License](LICENSE) | Original visual and software rights |
| [Contributing](CONTRIBUTING.md), [Support](SUPPORT.md), [Code of conduct](CODE_OF_CONDUCT.md), [Changelog](CHANGELOG.md) | Meaningful changes and truthful release evidence |

Use fictional local inputs, not actual user data, astronomical or weather forecasts, navigation or targeting. No harmful practical guidance, real correspondence, booking, external action, audio or music.

## Verified release and archive inventory

The [v0.1.0 distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified public GitHub package versions and named prereleases (24 controls plus umbrella) with 75 matching release attachments. Fifty public npm scope-specific archive variants are prepared offline, not submitted. All 26 canonical Pages URLs, sitemap and robots.txt responded HTTP 200.

    npm install @brajesh31-dev/jaadugar-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

## Download the verified code-only release without registry sign-in

[Umbrella v0.1.0 exact release](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/tag/v0.1.0) · [Felt Swatches v0.1.0 exact release](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/tag/felt-swatches-v0.1.0). Both public archive downloads were freshly fetched without authentication, checksum verified and installed offline in isolated consumer directories. See [download and install commands](docs/INSTALLATION.md#download-a-verified-release-archive-without-registry-sign-in). GitHub Packages requires registry authentication; public npm remains deferred.
