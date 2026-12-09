# Hero v1.14 · Logo, gold CTA, wind on hover (2026-12-09)

Built on v1.13. Changes, following Michał's notes:

- **Logo:** the Outshine logo from Figma (`img/outshine-logo.svg`, node 7324:75), inlined in `currentColor` at 20px high.
  It stands on its own, not in a pill, and moves with the pills: centred cluster on load, left margin on scroll.
- **Pills:** fully rounded (`border-radius: 999px`), the link hover too.
- **CTA:** the brand gold `#e6c680` (`--gold` on outshine.com), at 90% with a little glass, ink text.
  Hover: `#f3e6c9` (`--gold-hover` there).
- **Review panel:** hidden. The background parameters are settled.
- **Wind on hover:** over the main cloud, the cursor is an extra gust that stirs the cloud into eddies.
  - A local swirl with turbulence, around a centre that trails the cursor (`whirl*` in `homepage/lib/dither/dither.js`).
  - The figures are protected.
  - It starts after 0.25 s on the cloud, eases in over about 1.5 s and dies down over about 2 s after the cursor leaves.
  - Only before the flight starts. Off with `prefers-reduced-motion`.
  - Settings: `WHIRL` in `index.html` (radius 0.11, strength 1.6).

v1.13 and older render as before: `whirl` defaults to 0.
