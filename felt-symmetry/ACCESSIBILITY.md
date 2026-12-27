# Accessibility: Felt Symmetry

Generated buttons identify cell/ink and regain focus after clicked redraw. Undo disabled when history empty.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shade` | `HTMLSelectElement` |  |
| `#mirror` | `HTMLInputElement` | type=checkbox |
| `#felt` | `HTMLDivElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](felt-symmetry.css) · [Testing](TESTING.md)
