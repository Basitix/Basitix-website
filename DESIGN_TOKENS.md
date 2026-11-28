# Basitix Design Tokens (v3, light, minimal)

Source of truth for every colour, font, size, radius, spacing and motion value.
Components must use these tokens only. If a value is missing, add it here first.

Direction: white canvas, black ink, large type, real product screenshots doing the work.
The logo is black on white, so the site is too. Colour is rare and meaningful.

---

## 1. Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#FFFFFF` | Page background |
| `--bg-soft` | `#F6F6F4` | Alternate section background |
| `--surface` | `#FFFFFF` | Cards |
| `--surface-raised` | `#FBFBFA` | Inputs, tiles inside cards |
| `--border` | `#E7E7E4` | Hairlines, card borders |
| `--border-strong` | `#D4D4D0` | Hover borders, inputs |
| `--ink` | `#0A0A0A` | Headings, primary button, logo |
| `--text-2` | `#4A4A4A` | Body text |
| `--text-muted` | `#6B6B6B` | Captions, metadata |
| `--accent` | `#2F4BFF` | Focus ring, active nav underline, links on hover, small highlights |
| `--accent-hover` | `#2238D6` | Accent pressed or hover |
| `--accent-soft` | `#EEF1FF` | Tinted background behind accent text |
| `--success` | `#0B7A5C` | "Available" status only |
| `--success-soft` | `#E8F5F0` | Status badge background |
| `--inverse-bg` | `#0A0A0A` | One dark band per page (contact call to action) and footer |
| `--inverse-text` | `#FFFFFF` | Text on inverse |
| `--inverse-muted` | `#A8A8A8` | Secondary text on inverse |

```css
:root {
  --bg: #FFFFFF;
  --bg-soft: #F6F6F4;
  --surface: #FFFFFF;
  --surface-raised: #FBFBFA;
  --border: #E7E7E4;
  --border-strong: #D4D4D0;
  --ink: #0A0A0A;
  --text-2: #4A4A4A;
  --text-muted: #6B6B6B;
  --accent: #2F4BFF;
  --accent-hover: #2238D6;
  --accent-soft: #EEF1FF;
  --success: #0B7A5C;
  --success-soft: #E8F5F0;
  --inverse-bg: #0A0A0A;
  --inverse-text: #FFFFFF;
  --inverse-muted: #A8A8A8;
}
```

---

## 2. Typography

| Role | Latin | Arabic |
|---|---|---|
| Family | Lexend | Readex Pro |
| Weights in use | 400, 500, 600 | 400, 500, 600 |

| Token | Desktop | Mobile | Line height (Latin / Arabic) |
|---|---|---|---|
| `--fs-display` | 64 px | 40 px | 1.05 / 1.25 |
| `--fs-h1` | 48 px | 34 px | 1.1 / 1.3 |
| `--fs-h2` | 36 px | 28 px | 1.15 / 1.35 |
| `--fs-h3` | 24 px | 20 px | 1.25 / 1.4 |
| `--fs-body` | 17 px | 16 px | 1.5 / 1.7 |
| `--fs-small` | 14 px | 14 px | 1.5 / 1.65 |

- Arabic display and heading sizes are ~8% larger than Latin for equal visual weight.
- Maximum line length: 62 characters (Latin), 55 (Arabic).
- Headings use weight 600, body 400, buttons 500.

---

## 3. Layout, spacing, shape

- Spacing base: 8 px. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 120.
- Content width: 1200 px. Full-bleed only for the inverse band and footer.
- Grid: 12 columns desktop (24 px gutter), 8 tablet, 4 mobile (16 px gutter).
- Section padding: 120 px desktop, 96 px tablet, 64 px mobile.
- Radius: card 16 px, button 12 px, input 12 px, badge 999 px, product image frame 12 px.
- Borders: 1 px `--border`. Hover: `--border-strong`.
- Shadow: none by default. Card hover only: `0 8px 24px rgba(10,10,10,0.06)`.

---

## 4. Motion

- Easing (only one): `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Durations: fast 150 ms, base 250 ms, slow 500 ms.
- Reveal: fade and rise 16 px, once per element. No scroll-jacking, no looping animation.
- Reduced motion: all transitions become instant.
