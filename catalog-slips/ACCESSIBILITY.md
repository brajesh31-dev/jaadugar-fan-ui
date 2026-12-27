# Accessibility: Catalog Slips

Native search and topic labels; text cards and count; no clickable record.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#search` | `HTMLInputElement` | type=search |
| `#topic` | `HTMLSelectElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](catalog-slips.css) · [Testing](TESTING.md)
