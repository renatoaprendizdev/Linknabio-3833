# Design — renatostreaming link-in-bio

## Direction
Mobile-first single-screen link page. Minimal stacked buttons. Dark, calm, professional.
No decoration that competes with the links. Everything above the fold on a 390×844 viewport.

Reference style: "minimal stacked buttons" — profile block, one-line bio, four identical
full-width buttons, footer. Depth comes from a soft violet radial glow + noise, not from
gradients on cards.

## Color
Dark only. Near-black base, violet accent used for focus/hover/active states and one glow.

| Token | Value | Use |
|---|---|---|
| `--ink` | `oklch(0.145 0.012 285)` | page background |
| `--ink-raised` | `oklch(0.205 0.014 285)` | button surface |
| `--ink-raised-hover` | `oklch(0.255 0.02 288)` | button hover surface |
| `--paper` | `oklch(0.97 0.004 285)` | primary text |
| `--paper-dim` | `oklch(0.72 0.012 285)` | bio, labels, footer |
| `--violet` | `oklch(0.62 0.24 296)` | accent — ring, hover border, glow |
| `--violet-soft` | `oklch(0.62 0.24 296 / 0.14)` | glow, hover wash |
| `--hairline` | `oklch(1 0 0 / 0.09)` | button border, dividers |

Accent rule: violet appears on interaction and in exactly one ambient glow behind the
avatar. Never as a button fill at rest — that flattens the hierarchy when every button
matters equally.

## Typography
- Family: **Outfit** (geometric sans, variable) — self-hosted-feel via Google Fonts, weights 400/500/600.
  Chosen over Inter/Space Grotesk: same geometric clarity, less ubiquitous.
- Handle: 24px / 600 / -0.02em tracking
- Bio: 15px / 400 / 1.55 line-height / `--paper-dim`
- Button label: 16px / 500 / -0.01em
- Button meta (handle under label): 13px / 400 / `--paper-dim`
- Footer: 12px / 400 / 0.04em tracking / uppercase

## Layout
- Single column, `max-width: 26rem`, centered, `padding: 0 1.25rem`.
- Vertical rhythm: 4px base. Avatar → handle 20px, handle → bio 10px, bio → buttons 32px,
  button gap 12px, buttons → footer 40px.
- Safe-area aware (`env(safe-area-inset-bottom)`) so it clears iOS home bars.
- Content vertically centered on tall screens, top-aligned with padding on short ones.

## Components

### Avatar
88px circle. 1px hairline ring + 3px violet-soft outer ring. Behind it, a 320px radial
violet glow at 14% opacity, blurred — the only ambient color on the page.

### Link button
- Full width, 64px tall, `border-radius: 14px` (soft rectangle, not pill).
- Surface `--ink-raised`, 1px `--hairline` border.
- Layout: platform icon (20px, left, in a 40px rounded square tinted with the platform's
  own brand color at 16%) → label + handle stacked → chevron (16px, `--paper-dim`, right).
- Hover/focus: surface lifts to `--ink-raised-hover`, border → violet at 45%, translateY(-2px),
  chevron slides 3px right. 180ms ease-out.
- Active: translateY(0) scale(0.99) — gives physical press feedback on touch.
- Focus-visible: 2px violet ring, 2px offset. Keyboard parity is non-negotiable.
- Tap target exceeds 44px minimum comfortably.

### Copy-link button
Ghost button under the stack, hairline border only. Copies the page URL, swaps icon to a
check for 1.6s. No toast — the icon swap is the confirmation.

## Motion
One orchestrated page load, nothing else:
avatar (blur-in + scale 0.94→1) → handle → bio → buttons staggered 60ms apart → footer.
Each element: opacity 0→1, translateY 12px→0, 500ms cubic-bezier(0.16, 1, 0.3, 1).
Respects `prefers-reduced-motion` — reveals collapse to a plain fade at 1ms.

## Background
`--ink` base + one violet radial glow top-center + a tiled SVG noise overlay at 3.5% opacity
to kill banding on OLED screens. Static, no animation — this is the minimal variant.

## Tone (PT-BR, professional)
Clean and credible, no slang, no exclamation marks. Labels name the platform; the handle
sits beneath as metadata. Bio states what the person does, not how great it is.

## Anti-patterns avoided
- No purple gradient buttons (violet stays as accent/interaction only)
- No card grid — a link page is a decision list, so it stays a single column
- No Inter / Space Grotesk / Roboto
- No autoplaying media, no animated background in this variant
