# Hero v1.11 · Dawn built by the dither (2026-12-09)

Feedback on v1.10: it read as a fade from greyscale to colour, not as the dither building the scene. The sunrise should be visible and consistent with the final frame, and the dither dots can be revealed gradually.

## How it works

The page opens on clean black (`#0a0a0a`). Then the scene is built dot by dot:

- **Order:** each 2px cell lights up once local progress passes its Bayer threshold. Sparse, regular dots come first, then denser ones, until the frame is full. The final frame has no black cells left (checked).
- **Sunrise:** progress is highest at the horizon on the left, where the light comes from (`sun` 0.16, 0.9), and spreads from there across the frame. Bright parts of the image (sky, cloud) light up ahead of dark ones, so the figures stay silhouettes the longest.
- **Colour:** dots use the final palette from the first one. At first light they are warm and dim, then they settle into the final colour, so the sunrise ends exactly on the v1.8 frame.
- **Timing:** about 5.6 s, with 0.4 s of black first. Scrolling speeds it up, and `prefers-reduced-motion` shows the final frame.

## Review panel

The Dawn slider scrubs the sunrise. Replay dawn plays it again.

## Shader

New in `homepage/lib/dither/dither.js`: `dawnBuild` (the dot-by-dot build; dark cells are `nightTop`). It uses `dawn`, `sunX/Y` and `dawnBand`. v1.9 and v1.10 render as before.
