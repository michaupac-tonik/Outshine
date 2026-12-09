# Hero v1.9 · Dawn reveal (2026-12-09)

The approved background (v1.8: look, motion, flight into the cloud) with a sunrise reveal on load: from a night frame with little detail to the final frame. The UI comes later.

## How it works

Everything is in the dither:

- **Night:** a deep blue sky (`nightTop` → `nightLow`) with only a faint trace of the image (`nightDetail` 0.55). The figures and the cloud read as silhouettes.
  - A few stars sit on a fixed grid as single cells, and they twinkle.
  - The night has its own 8-colour palette (`nightPalette`), so it is dithered as carefully as the day.
- **Sunrise:** the light starts at the horizon on the left, where the image is warmest (`sun` 0.16, 0.9).
  - A warm glow (`glowColor`) runs ahead of a front spreading from there.
  - Behind the front, cells switch to the day frame in Bayer order, the same language as the hand-off to the light section.
- **Sharpening:** cells start at 8px and refine to 2px as the light comes, so the picture sharpens with the sunrise.
- **Timing:** the night holds for 0.6 s, then the sunrise takes 5.6 s.
  - Scrolling during the sunrise speeds it up ×4, so the flight never starts at night.
  - `prefers-reduced-motion`: no reveal, the final frame straight away.

## Review panel

- **Dawn** slider: scrubs the sunrise (moving it stops the autoplay).
- **Replay dawn:** plays it again from the night.
- Defaults as in v1.8 (Air 2.2, Evolve 3, Gust 2).

## Shader parameters

New in `homepage/lib/dither/dither.js`: `dawn` (1 = off), `sunX/Y`, `nightTop`, `nightLow`, `nightDetail`, `glowColor`, `stars`, `nightPalette`. At `dawn` 1 everything renders as in v1.8.
