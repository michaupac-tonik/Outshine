# Hero v1.23 · Centred lede, proof along the bottom (2026-12-09)

Built on v1.22.

## Changes

- **Nav CTA:** "Talk to an expert" stays in the nav at all times, as in v1.21. The v1.22 handoff is removed.
- **Hero actions:** the hero's own "Talk to an expert" is removed. Only "See results" remains (outline, `#results` → 04).
- **Lede, centred on the page under the H1** (the H1 block is centred too):
  - the question in Hanken 22, then the description in Hanken 15, then See results;
  - it follows the H1: top = the H1's top + the H1's height + a 24–44px gap.
- **Bottom of the frame, proof only:**
  - a gold hairline on the nav margins;
  - one row: the client logos spread over the left (up to 900px), the three results as one compact group on the right edge, centred vertically.
- **Short viewports:** the H1 (and with it the lede) lifts a little, `46.4% − max(0, (820px − 100vh) × .3)`, so the lede clears the proof row. It moves 30px at 720px high and not at all from 820px up.

Checked:
- **1280×720:** 46px between the lede and the hairline. The results end on the right margin.
- **1440×900** and **1920×1080:** the lede is centred under the H1, with no overlaps.
