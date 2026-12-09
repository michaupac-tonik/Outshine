# Hero v1.22 · Compact results, one CTA at a time (2026-12-09)

Built on v1.21.

## Changes

- **Logos:** opacity .8 (was .88), 1 on hover.
- **Results:**
  - The three results are now one compact group instead of three wide columns: 32–48px apart, with labels wrapping at 9.5em.
  - The group's right edge sits on the right margin, the same edge as the actions below, so the right side reads as one column (results over actions). The left side mirrors it (copy over logos).
- **One "Talk to an expert" at a time:**
  - While the hero content is on screen, the nav shows only the logo and the links, centred as a pair. The hero's own actions carry the CTA.
  - As the hero content leaves on scroll (`--leave`, the first 7% of the track), the nav CTA fades in and the cluster widens to make room. It then spreads to the margins as before.
  - Scrolling back up reverses it.
  - The nav CTA is `visibility: hidden` while invisible, so it cannot be focused or clicked.

Checked at 1280, 1440 and 1920, plus the scroll handoff at 1440 (CTA opacity 0 at the top, about .46 at 8vh, 1 at 50vh, and 0 again back at the top).
