# Hero v1.6 · Scroll into the cloud (2026-12-09)

Michał's second pass on the look, his motion strengths, and a new scroll: into the image instead of down the page.

## Look (Michał's JSON from the dither tool)

- Framing: `focusX` 0.36, `focusY` 0.5.
- Light top wash: `topSize` 1, `topStrength` 0.15.
- A much smaller bottom fade: `bottomSize` 0.82, `bottomStrength` 0.15.
- Everything else as Painterly. The motion fields in that JSON were the tool's zero defaults, so the motion set-up from v1.5 is kept.

## Motion

- Defaults: Air 2.2, Evolve 3 (Michał). Cursor and the rest are unchanged.

## Scroll: into the cloud

- The hero is a 320vh scroll track with a pinned 100vh stage.
- Scrolling moves the camera into the main cloud, just under the figures' feet: zoom 1 → 9, and the centre of the frame travels from the starting framing to that point. The figures pass out of frame at the top.
- The bottom fade disappears in the first 30% of the track.
- From 55% to 95% the frame dissolves into `#f4f1ee` (`topColor`, also `--light`) through the dither, and the dither strength settles with it. The last frame is exactly `#f4f1ee` (checked: one colour), so the light section below starts without a seam.
- The cloud no longer rises on scroll (the dive replaces it). Scrolling still stirs the air ("Gust" slider).
- `prefers-reduced-motion`: no zoom, no animation; the frame only dissolves into the light colour.

New shader parameter in `homepage/lib/dither/dither.js`: `washAll` (0–1, mixes the whole frame toward `topColor`; off by default).
