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
