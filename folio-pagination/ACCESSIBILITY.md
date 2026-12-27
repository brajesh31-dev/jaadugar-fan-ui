# Accessibility: Folio Pagination

Native numeric labels/buttons and visible page text; invalid state display does not guarantee all controls disabled.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#total` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#jump` | `HTMLInputElement` | type=number, min=1, max=200 |
| `#go` | `HTMLButtonElement` |  |
| `#prev` | `HTMLButtonElement` |  |
| `#next` | `HTMLButtonElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](folio-pagination.css) · [Testing](TESTING.md)
