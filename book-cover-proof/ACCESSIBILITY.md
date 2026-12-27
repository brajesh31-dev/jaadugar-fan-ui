# Accessibility: Book Cover Proof

Native title/color labels, text count; current title and colors readable independent of decorative preview.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#title` | `HTMLInputElement` | maxlength=50 |
| `#ink` | `HTMLInputElement` | type=color |
| `#trim` | `HTMLInputElement` | type=color |

Native keyboard interaction applies. Summary differs from role=status; do not assume every redraw announces automatically. Review focus for generated elements, visible labels, text output, 930/390/320 CSS-pixel widths with zoom and reduced motion. Review requirements are not full formal compliance.

[Markup](index.html) · [Styles](book-cover-proof.css) · [Testing](TESTING.md)
