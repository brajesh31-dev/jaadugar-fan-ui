# Accessibility: Decorative Bearing Card

Native labelled slider and textual mock label, not relying on arrow alone.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#angle` | `HTMLInputElement` | type=range, min=0, max=359 |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](decorative-bearing-card.css) · [Testing](TESTING.md)
