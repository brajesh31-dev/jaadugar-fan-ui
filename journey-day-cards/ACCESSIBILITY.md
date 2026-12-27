# Accessibility: Journey Day Cards

Native text/date labels and named Remove controls; duplicates require row context, redraw may lose focus.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#date` | `HTMLInputElement` | type=date |
| `#add` | `HTMLButtonElement` |  |
| `#days` | `HTMLDivElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](journey-day-cards.css) · [Testing](TESTING.md)
