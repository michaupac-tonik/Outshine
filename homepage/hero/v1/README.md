# Hero v1 (2026-12-09)

Desktop only, 1440px. Base: v3.11 · 01 Opening (with the v3.11 navigation as a placeholder).

Preview: serve `homepage/` locally (e.g. `python3 -m http.server 4321 --directory homepage`) and open `/hero/v1/`. Fonts do not load over `file://`.

## What it does

1. **Intro (night, terminal):** the scene first renders as ASCII characters (terminal register, after basement.studio). The status panel fills a segmented bar ("Initialising"), log lines come in, then the scene resolves cell by cell into a coarse dither, a fine dither, and the painted landscape with a light dither texture on top.
2. **H1 in Redaction:** each letter steps through the cuts 100 → 70 → 50 → 35 → 20 → 10 → Redaction Regular, staggered.
3. **Scroll (dawn):** the hero is pinned for 300vh. Daylight spreads out from the sun with a dithered edge (night → day). The camera rises and moves toward the two people on the cloud. The text turns from light to dark as daylight reaches it. The panel clock runs from 05:40 to 07:25, and the bar becomes "Daylight".

## Typography

- H1: Redaction (all cuts, no italics). Body, UI and panel: Hanken Grotesk. Both are OFL; the licences are in `fonts/`.
- The client flagged mixing sans and serif, especially with italics, as "screams AI". Here the serif is limited to the H1, and there are no italics.

## Image

- The scene is painted in code: an original painterly landscape. Motif: two people on a cloud, risen above the fields, after Magritte's *The Art of Conversation* / *Infinite Recognition*. It uses no fragment of the paintings.
- Per the client comments: the panel is a solid dark panel with corner marks, not frosted glass; there are no metric counters and no "O" mask in the hero; the panel uses a date and time treatment.

## Next steps to consider

- A real painted background (illustrator or a generated image) in place of the procedural one, with a separate night version.
- Final logo and navigation from section 00.
