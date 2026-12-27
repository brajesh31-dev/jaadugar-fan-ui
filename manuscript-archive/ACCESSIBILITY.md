# Accessibility: Manuscript Archive

Generated motif buttons expose accessible name and aria-pressed, focus regained after selection; filter/sort labelled, summary occupancy and shown count distinct.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#motifs` | `HTMLDivElement` |  |
| `#pocket` | `HTMLSelectElement` |  |
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#place` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |
| `#filter` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](manuscript-archive.css) · [Testing](TESTING.md)
