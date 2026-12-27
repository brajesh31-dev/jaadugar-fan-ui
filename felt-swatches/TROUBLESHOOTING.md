# Troubleshooting Felt Swatches

| Symptom | Review |
|---|---|
| Initial state missing | Verify [markup](index.html), [script](felt-swatches.js) and load order. |
| Setting value has no effect | Dispatch actual native event; assignment alone is inert. |
| Model state unexpected | Three native color wells redraw three swatch cards with uppercase hex and matching border color. Distinct count uses Set of current color strings. Equal colors reduce count but never remove card. No physical dye/material guidance or export. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source illustration | Existing authorized source asset distinct from strict code-only archive. |

Report revision/browser/viewport, native actions, observed and expected text. Use only benign fictional values. [Testing](TESTING.md)
