# Troubleshooting Catalog Slips

| Symptom | Review |
|---|---|
| Initial state missing | Verify [markup](index.html), [script](catalog-slips.js) and load order. |
| Setting value has no effect | Dispatch actual native event; assignment alone is inert. |
| Model state unexpected | Four fixed fictional tuples, title/category/code. Search lowercases but does not trim, matches title only (not category/code); category combines with AND. All clears topic restriction, not search. Result preserves original order; zero matches valid. No real archive search. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source illustration | Existing authorized source asset distinct from strict code-only archive. |

Report revision/browser/viewport, native actions, observed and expected text. Use only benign fictional values. [Testing](TESTING.md)
