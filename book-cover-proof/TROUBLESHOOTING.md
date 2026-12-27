# Troubleshooting Book Cover Proof

| Symptom | Review |
|---|---|
| Initial state missing | Verify [markup](index.html), [script](book-cover-proof.js) and load order. |
| Setting value has no effect | Dispatch actual native event; assignment alone is inert. |
| Model state unexpected | Title mirrored literally via textContent, cover ink updates background, trim sets borderColor only (not border style or thickness). Summary is JS string length including spaces, not grapheme count. Empty title valid. No print file, real book production or official mark. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source illustration | Existing authorized source asset distinct from strict code-only archive. |

Report revision/browser/viewport, native actions, observed and expected text. Use only benign fictional values. [Testing](TESTING.md)
