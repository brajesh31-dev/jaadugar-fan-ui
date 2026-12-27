# Accessibility: Horizon Cutout

Labelled ranges, textual difference independent of silhouette color.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=range, min=10, max=100 |
| `#b` | `HTMLInputElement` | type=range, min=10, max=100 |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](horizon-cutout.css) · [Testing](TESTING.md)
