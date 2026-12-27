# Troubleshooting Folio Pagination

| Symptom | Review |
|---|---|
| Initial state missing | Verify [markup](index.html), [script](folio-pagination.js) and load order. |
| Setting value has no effect | Dispatch actual native event; assignment alone is inert. |
| Model state unexpected | Total integer1–200; current page bounded above on valid draw. Jump validates integer within total; Prev/Next update closure, disabled at valid bounds. Invalid total only changes page text, leaving previous jump value/nav disabled states stale; if a previously enabled nav is clicked while invalid it can mutate page before next valid draw. Restore valid total before using navigation. Not a real book database. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source illustration | Existing authorized source asset distinct from strict code-only archive. |

Report revision/browser/viewport, native actions, observed and expected text. Use only benign fictional values. [Testing](TESTING.md)
