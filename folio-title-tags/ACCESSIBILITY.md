# Accessibility: Folio Title Tags

Native title/category labels and named Remove buttons; redraw may lose focus; text status plus count.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=40 |
| `#category` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#tags` | `HTMLDivElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](folio-title-tags.css) · [Testing](TESTING.md)
