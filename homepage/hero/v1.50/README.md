# Hero v1.50 · Clean

A clean version of the hero with no switches. Michał: "a cleaned-up version based on this hero view (the compare page, view 5), with no switches, and with the latest section 2 with the data and the quote."

Address: `http://localhost:4341/hero/v1.50/`

## What it is made of

- **Base:** v1.48 from `claude/hero-background-344d61` at `f17a5b5`, as the compare page's view 5 shows it (`?look=vivid&ink=1&fig=a-nano-r`). That state is now the only one:
  - The picture is `a-nano-r`, the approved v1.47c picture.
  - The look is v1.48's "vivid" in its ink-type form: saturation 1.14, contrast 1.02, top haze 0.1, and a soft sand fade at the bottom (`#f6ede4`, 0.4 / 0.22).
  - The type is ink. `html.ink` is set in the markup and is not switched.
  - The gap between the crawl and the partners is the wider one from v1.48e.
- **Ported from v1.46f/g** (`feat/hero-ui`, `7716173`): the client logo crawl, with Tines, Clearbit and Heap, and the glowing O that follows the logo's O. v1.48 was built before these, and they are Michał's decisions for the HP, so they are applied as in v1.49.
- **Section 2 v1.5** (the facts and the quote), exactly as in v1.49:
  - The facts are on the left in D2.
  - The quote is on the right in Redaction 10 at 22px.
  - The picture calms while the strip is in: wash 0.62, spread 0.4, cells ×1.5.
  - The hero's reveal starts with the scroll.
- `lib/dither/dither.js` is unchanged.

## Removed

- **Switches:**
  - the look, picture and type pill (`.lookswitch`);
  - the hidden review panel (`.review`) and its Replay dawn and Pause motion buttons;
  - the L shortcut.
- **URL parameters:** `look`, `ink`, `fig`, `embed` and `dawn`. The page reads no URL parameters.
- **Unused pictures:** only `cover-c-a-nano-r.jpg` is copied.
- **Kept as fixed values:**
  - The motion strengths the panel used to set: cursor 1, air 2.2, evolve 3, gust 2. These are its defaults.
  - The default dawn. The `?dawn=` variant branches are still in the code, but nothing turns them on any more (`DAWN_MODE = null`). Taking them out would have meant reworking the reveal, so they stay.

## Section 2 on this picture

Section 2 already uses ink type, and it is the same as in v1.49. Nothing needed to change. The ink-type look has a light sand fade at the bottom where v1.49 has a dark one, so the picture under the strip is about as light as before.

Contrast in the page is measured over the live dither under each line box, without the paper glow. The table shows the median / the worst 5%.

| Text | 1440 · progress 0.26 (the strip appears) | 1440 · 0.38 | 1440 · 0.50 | 1280 · 0.38 | 1920 · 0.38 |
|---|---|---|---|---|---|
| Numbers (ink) | 12.8 / 10.7 | 14.3 / 12.8 | 12.8 / 10.7 | 14.3 / 12.8 | 12.8 / 12.8 |
| Captions (S 14, ink-2) | 10.9 / 10.0 | 11.2 / 10.0 | 10.0 / 8.4 | 10.0 / 10.0 | 10.0 / 10.0 |
| Quote (R10 22, ink) | 10.0 / 9.4 | 10.7 / 10.0 | 12.8 / 10.0 | 10.0 / 10.0 | 10.0 / 9.4 |
| Name (S 14, ink) | 12.8 / 10.7 | 10.7 / 10.0 | 10.7 / 10.0 | 10.7 / 10.0 | 10.7 / 10.0 |
| Role (S 14, ink-2) | 10.0 / 8.4 | 7.9 / 7.3 | 8.4 / 7.9 | 8.4 / 7.9 | 7.9 / 7.3 |

The lowest value is 7.3:1; AA asks for 4.5:1.

## Layout (measured)

| | 1280 × 800 | 1440 × 900 | 1920 × 1080 |
|---|---|---|---|
| Section 2: both columns end on | 609px | 675px | 803px |
| Lines per caption | 2 / 2 / 2 | 2 / 2 / 2 | 2 / 2 / 2 |
| Gap from the crawl to the partners | 82px | 92px | 120px |

## Stills (1440 × 900)

- `stills/v1.50-open-1440.png`: the first view, after the reveal.
- `stills/v1.50-section2-1440.png`: section 2, at progress 0.45.

## v1.50b · A soft way out, and no mosaic in the zoom

Michał, on the scroll transition (the zoom in): the text should fade out softly (ease-out) in the hero and in section 2, and the pixels should fade out gradually too, so the screen never shows a random mosaic. His screenshot showed the whole screen covered by a regular checker of large cells, with no content.

- **Text exits are on one curve** (`window.EXIT`): linear in a scroll range, then ease-out (cubic).
  - Hero (H1, lede, button, the shade, the logo bar): progress 0.005–0.15. It was a smoothstep over 0.005–0.07, which read as a cut.
  - Section 2 (facts, quote): progress 0.52–0.70. It was a smoothstep over 0.56–0.66.
- **The pixels fade out** in two parts:
  - The dither crossfades into the smooth picture (the shader's `mix`, 1 → 0, at progress 0.5–0.72), together with section 2's exit and before the zoom gets close.
  - The smooth picture then washes into `--light` (`washAll` → 1, at 0.74–0.98).
  - This replaces the ordered (Bayer) dissolve, which ended in a full-screen checker of its own.
- **Where the checker came from:** as section 2 left, the dither went back from the calm spread (0.4) to the full one (1) over the zoomed, almost flat picture. That made the regular checker. The calm treatment now stays until the pixels have gone.
- **Reload mid-scroll:** the hero text sat over section 2 for about 3s after a reload. The module waits for the picture before its first frame, and until then nothing set `--leave`. A small script before the module now sets `--leave` and `--gone` from the scroll position at once and on every scroll, so the text is in the right state from the first paint.
- `lib/dither/dither.js` is unchanged (`mix` already exists).

**Measured**

The screen was checked at progress 0.6 and 0.66 at 1280 and 1920, and at 0.08, 0.56, 0.62, 0.7, 0.82 and 0.94 at 1440. The cells fade at every width. From 0.70 on, the picture is smooth, and it ends as an even `--light`.

Section 2 contrast at 1440, worst 5% (median / worst for the numbers in v1.50 above):

| Progress | Numbers | Captions | Quote | Role |
|---|---|---|---|---|
| 0.26 | 12.8 | 10.0 | 9.4 | 8.4 |
| 0.38 | 12.8 | 10.0 | 10.0 | 7.9 |
| 0.50 | 10.7 | 7.9 | 10.0 | 7.9 |

1280 and 1920 are as in v1.50: the background under the strip did not change before 0.5. After 0.5 the text is fading out.

After a reload at progress 0.45, `.content` has opacity 0 before the module has started.

Stills (1440): `stills/v1.50b-exit-0.08-1440.png` (the hero text halfway out), `stills/v1.50b-zoom-0.62-1440.png` and `stills/v1.50b-zoom-0.70-1440.png`.

## v1.50c · Smaller crawl logos

Michał: the logos in the crawl a little smaller. Every logo is now 85% of its optical height. Splunk goes from 19.2 to 16.3px and Heap from 22.7 to 19.3px. Ansarada is held at 10px (85% would be 8.8px) so it stays legible. The partners stay in S 14px.

## v1.50d · The numbers develop from pixels, like "as our clients"

Michał: the section 2 numbers should get the same pixel effect as "as our clients" in the hero.

- **Same mechanism and timing as the H1:**
  - Each number is split letter by letter (`.c`), and the "~" is a letter of its own.
  - The H1's own `drawPixel` draws each letter as hard-edged blocks on a canvas over it. It goes through the same `PIX` steps (grids 100 → 70 → 50 → 35 → 20, then the type), at 85ms a step, with the same stagger and scatter.
- **When:**
  - The numbers start on section 2's own clock, when the strip arrives with the scroll. Each letter starts with its word's slide-in, so the numbers sharpen as they rise.
  - When the scroll goes back above the strip, they are pixelated again for the next time.
  - The exit is unchanged: the soft ease-out fade from v1.50b.
- **The same as before:**
  - Ink colour, size and contrast. The worst 5% for the numbers is 12.8:1 at 1280, 1440 and 1920.
  - Layout: the numbers measure exactly as plain text (65.3 / 260.5 / 182.3px at 1440), because Chrome keeps the kerning across the letter spans. The columns still end on the same line (609 / 675 / 803px).
- **Accessibility:**
  - The real text of the numbers stays in the DOM. It is only transparent while a letter is pixelated, and it is plain text again once developed.
  - Each canvas has `aria-hidden="true"`, the H1's included.
- **Reduced motion:** sharp numbers at once, no canvases (checked with `prefers-reduced-motion: reduce` emulated).

Still: `stills/v1.50d-numbers-developing-1440.png`, 450ms after the strip arrives: "21" sharp, "16 years" still in blocks.
