# Accessibility: Folio Border

Native range/select/color labels, numerical/style text readable; no color-only state.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#width` | `HTMLInputElement` | type=range, min=1, max=12 |
| `#style` | `HTMLSelectElement` |  |
| `#ink` | `HTMLInputElement` | type=color |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](folio-border.css) · [Testing](TESTING.md)
