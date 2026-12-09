# Hero v1.31 · O-ring buttons, balanced lines, a darker frame, a scroll cue (2026-12-09)

Built on v1.30 after Michał's review and a second reference recording ("View case study": a circle grows from the pointer and fills the button).

## Balanced lines: a global rule

```css
h1, h2, h3, p, li, blockquote, figcaption, dd, dt, .note { text-wrap: balance; }
```

This applies to every text block, unless Michał asks otherwise for a specific block. The lede no longer overrides it.

## O-ring buttons (replacing the pixel dissolve)

- **Structure.** A copy of the label, on the fill colour, sits over the button and is masked by a ring, the logo's O.
- **Hover in.**
  - The ring grows from where the pointer enters until it covers the farthest corner.
  - Its hole starts at the O's own proportion: inner/outer radius 0.506, from the logo, 12.8/25.3.
  - The hole closes over the second half of the growth, so the fill ends solid.
- **Hover out.** The ring shrinks back towards the exit point, reopening the hole on the way.
- **The label splits cleanly along the ring's edge,** because the covered part is the inverted copy.
- **Timing (`RING` in the script):**
  - It grows in 0.42s and shrinks in 0.34s, with an ease-out.
  - An interrupted hover continues from the current size, with a duration proportional to the distance left.
- **Colours (`--fill` / `--fill-text`):**

  | Button | Fills into | Label on the fill |
  | --- | --- | --- |
  | Primary (nav) | ink | cream |
  | Primary in the dark nav state | cream | ink |
  | Secondary (See results) | cream | ink |

  The secondary button's fill covers its 1px outline (`--bw`).
- **Focus** fills the button from its left side.
- **Reduced motion:** the fill swaps instantly.
- **Measured** with entry 30px in from the left: at 150ms the outer radius is 38px and the hole 19px. At 550ms it is solid (outer 105px, hole 0). 450ms after leaving it is empty.

## A darker frame, still light

- **A gentle shade** (`.stage::after`) sits over the dithered image:
  - a radial layer behind the opening, `rgba(28,16,6,.26)` at the centre falling to `.08` at the edges;
  - a bottom gradient, `.22` to transparent over 22% of the height, behind the proof bar.
- **It arrives with the UI and lifts as the opening leaves,** so the flight and the ink quote in the cloud stay bright.
- **The palette is unchanged.** The shader is untouched; the shade is a warm-brown overlay.

## Proof bar: logos left, a scroll cue right

- **Layout:** logos on the left; on the right, "Scroll to see how ↓" with a small O ring.
- **The ring fills in gold with the hero's scroll progress** (`--p`), so the cue is also a progress mark for the few scrolls the hero takes.
- **The arrow nudges down every 2.4s.** It stays still with reduced motion.
- **It links to `#results`.**

## Measured

| Viewport | Lede | Proof bar | Logos | Cue |
| --- | --- | --- | --- | --- |
| 1280×720 | 349–515 | 655–697 | 22–697 | 1102–1258 |
| 1440×900 | 452–618 | 825–871 | 24–721 | 1259–1416 |
