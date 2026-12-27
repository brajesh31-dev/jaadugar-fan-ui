# Accessibility: Cloud Print Count

Native shape select and actions, per-category count text alongside unlabeled progress indicators; summary totals prints.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#shape` | `HTMLSelectElement` |  |
| `#add` | `HTMLButtonElement` |  |
| `#undo` | `HTMLButtonElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](cloud-print-count.css) · [Testing](TESTING.md)
