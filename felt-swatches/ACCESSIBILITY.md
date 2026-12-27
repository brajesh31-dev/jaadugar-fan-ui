# Accessibility: Felt Swatches

Native color inputs with named labels; hex and count textual, not relying only on perceived color.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#a` | `HTMLInputElement` | type=color |
| `#b` | `HTMLInputElement` | type=color |
| `#c` | `HTMLInputElement` | type=color |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](felt-swatches.css) · [Testing](TESTING.md)
