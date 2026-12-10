# Hero v1.46 · Framed, with a large H1

Built on v1.43 (v1.45 state), after Michał's sketch of 2026-12-10: get the most out of the typography with a much larger H1, set the picture in a frame, and give the logos a bar of their own. The sketch was a reference, not a spec.

- **H1:** `clamp(64px, 9.4vw, 180px)`: 120 / 135 / 180px at 1280 / 1440 / 1920 (was 58 / 65 / 87px).
  - Tracking keeps its proportion (-.03em = -2px at 65px), and the line height stays at .85.
  - The rest of the scale is unchanged: L 22, S 14. The H1 overlaps the cloud a little, as in the sketch, and stays clear of the figures.
  - The pixel-built "as our clients" scales with it.
- **Frame:** the picture sits `--frame` from the edges (12px at 1440, 8–16px) with 14px corners, on the page colour `#f6ede4`.
  - The nav, the opening, the mega menu and the proof strip all sit inside it.
- **Logo bar:** under the picture, `--bar` tall (65px at 900, 60–76px). It holds the client logos in ink (the white files turned dark, 72%) on the left, and the partner status in ink on the right, both on the nav's margins.
- Kept on purpose:
  - The H1 is flush left, without the sketch's indented second line.
  - No full stop after "clients", as set in v1.44.
  - The proof strip's numbers keep their v1.43i size; they no longer equal the H1.
- `stills/` holds the first view at 1280, 1440 and 1920.

## v1.46b · Michał's notes on v1.46

- **H1:** a step smaller, `clamp(56px, 7.3vw, 140px)`: 93 / 105 / 140px at 1280 / 1440 / 1920. The second line is indented .6em, as in the sketch.
- **Frame in motion:**
  - The reveal opens full-bleed. The frame closes in with the UI (`--fk` 0 → 1 on the same curve as `--ui`), and opens out again over the first 10% of the scroll, back to a full-screen picture.
  - The picture is clipped (`clip-path: inset(… round …)`), never resized, so nothing in it moves.
- **Corners:** 8px (were 14px).
- **Menu shade:** the scrim and its blur are clipped to the picture, so the frame and the logo bar stay sharp.
- **Preliminary palette** (from outshine.com today: its CSS variables and most used colours), with no pure white or black:

  | Token | Value | Role |
  |---|---|---|
  | `--ink` | `#212121` | type on light, the logo files |
  | `--ink-2` | `#333333` | secondary type |
  | `--stone` | `#9b9b9b` | muted type |
  | `--paper` | `#f8f6f0` | type on the picture, fills (was white) |
  | `--sand` | `#f6ede4` | the frame, the reveal's first colour |
  | `--sage` | `#d0d5d2` | the cool touch |
  | `--gold` | `#e6c680` | the button circles (was `#d3b878`) |
  | `--gold-light` | `#f3e6c9` | gold hover |
  | `--gold-deep` | `#bfa772` | gold on light |

  `?dawn=white` keeps pure white on purpose (a review variant).

## v1.46c · Thinner frame, lower bar, the bar arrives with the logos

- **Frame:** 40% thinner, `clamp(5px, .5vw, 10px)` (7px at 1440, was 12px).
- **Bar:** lower, `clamp(46px, 5.6vh, 60px)` (50px at 900 tall, was 65px).
- **Sync:** the bar now opens with the logos (`--bk`), not with the frame.
  - It starts on the logos' step of the reveal clock (`LOGO_T`, 1.6s) and runs over the same 0.9s, with an ease-out close to the reveal's curve.
  - Measured: bar 56% / first logo 73% opaque, then 86% / 94%, together.
  - The logo row sits on the viewport's bottom edge, at the bar's full height, so the bar opens under it.

## v1.46d · One balanced reveal sequence

- The frame and the logo bar are one shape. They close in together as the first step of the reveal clock: 1.0s, with an ease-out close to the reveal's curve. The bar is no longer a late extra.
- The steps, in seconds on the reveal clock:

  | Element | Starts at |
  |---|---|
  | Frame and bar | 0 |
  | Nav links | 0.2 |
  | H1, word by word | 0.35 |
  | Logos (stagger .04) | 0.45 |
  | Nav CTA | 0.5 |
  | Partner status | 0.65 |
  | Lede | 1.0 |
  | Button | 1.3 |

- The sequence: the stage first, then the nav and the H1 from the top down. The logos settle into the bar as it lands, and the lede and the button close it.
- Everything is in by about 2.2s; the last step used to start at 2.0s.

## v1.46e · The nav line comes with the scroll

- No line under the nav in the hero, and it is no longer part of the reveal.
- It fades in with the first scroll, together with the compact nav:
  - 1px high (was 2px).
  - The full width of the viewport, edge to edge (it was on the page margins).
- It fades out while a mega-menu tab is open, and comes back when the menu closes.

## v1.46f · The client logos crawl

- Only the client logos move, in a slow, endless crawl to the left (about 20px/s, `CRAWL.speed`). The partner status stays still.
- **How it works:**
  - The logo row is repeated three times, and the copies are hidden from assistive tech.
  - The track moves one set's width per loop, so the seam never shows.
  - Both ends fade over 48px. The left fade sits outside the page margin, so at rest the row still starts on the margin.
- **Interaction:** hover slows the crawl to 20%. With reduced motion the row stands still.
- **11 client logos** (was 8). Added Tines, Clearbit and Heap, the three in today's "Trusted by industry leaders" strip on outshine.com that we did not have.
  - Downloaded with Michał's go-ahead on 2026-12-10 (Webflow CDN, 1200×700 originals).
  - Processed as in v1.20: white PNGs, 120px high, alpha from the ink.
  - The grey wordmarks of Tines and Clearbit got their ink strengthened (×1.8 and ×1.7), so they read like the others.
  - Sizing is optical, as in v1.20. Clearbit is set 15% larger (21.5px), because its large icon makes the small wordmark look smaller.
  - Order: Splunk, Karbon, LeanData, Ansarada, Tines, Twilio, dscout, Clearbit, Postman, Heap, Redis.
