
# Source and verified code-only integration

Serve original authorized checkout over loopback:

    python3 -m http.server 8080 --bind 127.0.0.1

Open localhost:8080, or localhost:8080/book-cover-proof/ for standalone. Keep relative HTML/JS/CSS/art folders intact for source gallery. Independent source page does not require a registry login/build or runtime dependency. Do not expose entire project or node_modules publicly.

Source manifests are private with original name/version and complete illustrated content. Existing source verifier packs and installs 26 local art-bearing archives; no public rights transfer or registry availability implied.

Verified GitHub strict v0.1.0 has 24 eligible generic JS/CSS plus umbrella and approved code-focused docs/license/metadata. Manuscript Archive held due CSS atlas and named runtime; original source page remains. Strict archive omits HTML, all art/neutral replacements, source examples and new declarations. Example identity @brajesh31-dev/jaadugar-book-cover-proof@0.1.0; umbrella @brajesh31-dev/jaadugar-fan-ui@0.1.0 (GitHub verified). With the verified release tarball, install in separate clean offline consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

Inspect actual manifest exports. Individual slug.js/css; umbrella slug/slug.js/css. Provide compatible native input IDs/labels and result containers before deferred script starts. For Book Cover Proof, #title, #ink and #trim inputs, #heading, #cover and #summary results as in [actual page](../book-cover-proof/index.html) and [runtime](../book-cover-proof/book-cover-proof.js). This updates CSS background/border color, not border style. Keep one independent document and synthetic title/colors; IIFE not imported callable library. Consumer supplies independently cleared art. No actual scholarly, measurement, navigation or practical advice.

For installed tests use authorized source markup/art as separate external host fixture, actual installed JS/CSS HTTP response bytes must match reviewed original code. No source fallback. See [Architecture](ARCHITECTURE.md) and [Package inventory](PACKAGES.md). Production runtime no package dependency; Playwright development-only. Managed installer availability separate from actual browser pass.

Public npm staging remains deferred. Public GitHub versions and named releases were independently verified; public npm is deferred. Do not expose credentials, bypass limits or switch registry destinations to resolve access errors. See [Release](RELEASE.md).

## Verified GitHub Packages umbrella

GitHub Packages npm registry installation requires authentication, including for public packages. With appropriate registry authentication:

    npm install @brajesh31-dev/jaadugar-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts

See the [verified inventory](STAGING-INVENTORY.md) and individual component guides.


## Download a verified release archive without registry sign-in

The GitHub releases are prereleases. Use the exact versioned tags, not a repository's Latest shortcut. Both examples below were downloaded without authentication, SHA-256 checked against their release checksum and committed inventory, and installed in clean offline consumer directories. Each archive contains original code only; it does not render a standalone page without compatible host markup.

### Umbrella v0.1.0

[Exact release](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/tag/v0.1.0) · [Archive](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/download/v0.1.0/brajesh31-dev-jaadugar-fan-ui-0.1.0.tgz) · [SHA-256 checksum](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/download/v0.1.0/sha256.txt)

Expected SHA-256: `e74e36a61fba33e31e8c312e861fb44e6e77922d6cb9a2482caed20879d599d1`.

In a new empty directory, download both files above then verify and install:

    sha256sum -c sha256.txt
    npm install --offline --ignore-scripts --no-package-lock ./brajesh31-dev-jaadugar-fan-ui-0.1.0.tgz

### Felt Swatches single control v0.1.0

[Exact release](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/tag/felt-swatches-v0.1.0) · [Archive](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/download/felt-swatches-v0.1.0/brajesh31-dev-jaadugar-felt-swatches-0.1.0.tgz) · [SHA-256 checksum](https://github.com/brajesh31-dev/jaadugar-fan-ui/releases/download/felt-swatches-v0.1.0/sha256.txt)

Expected SHA-256: `25e3d55174097b881c5f0515ae07614815eabea05bd6b140895418ccb5284c14`.

Use a second empty directory and its own checksum:

    sha256sum -c sha256.txt
    npm install --offline --ignore-scripts --no-package-lock ./brajesh31-dev-jaadugar-felt-swatches-0.1.0.tgz

See [Felt Swatches host contract](../felt-swatches/README.md) and [verified archive inventory](STAGING-GITHUB.md) for other release identities. Do not use GitHub's auto-generated full source ZIP/TAR instead of these code-only release attachments.
