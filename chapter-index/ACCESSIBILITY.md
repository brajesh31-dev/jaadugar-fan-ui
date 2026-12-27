# Accessibility: Chapter Index

Generated pressed buttons restore focus after selection. Not formal tablist keyboard model; native Tab/button semantics, remove disabled when empty.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#name` | `HTMLInputElement` | maxlength=40 |
| `#add` | `HTMLButtonElement` |  |
| `#remove` | `HTMLButtonElement` |  |
| `#tabs` | `HTMLDivElement` |  |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](chapter-index.css) · [Testing](TESTING.md)
