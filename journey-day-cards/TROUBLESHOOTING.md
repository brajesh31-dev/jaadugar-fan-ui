# Troubleshooting Journey Day Cards

| Symptom | Review |
|---|---|
| Initial state missing | Verify [markup](index.html), [script](journey-day-cards.js) and load order. |
| Setting value has no effect | Dispatch actual native event; assignment alone is inert. |
| Model state unexpected | Record requires trimmed nonempty name and date; appends object, sorted lexically by ISO date. Equal dates and duplicate names allowed, input values retained. Remove targets object identity; invalid silently adds nothing. Fictional story labels only, no actual itinerary/date booking. |
| Reload lost prior state | Expected ephemeral source. |
| Missing source illustration | Existing authorized source asset distinct from strict code-only archive. |

Report revision/browser/viewport, native actions, observed and expected text. Use only benign fictional values. [Testing](TESTING.md)
