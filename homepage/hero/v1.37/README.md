# Hero v1.37 · A gold circle under a white chevron (2026-12-09)

Built on v1.36. Michał's note: try a gold circle under the chevron in the button, with the chevron always white.

- **One look in every button and state.** The 22px circle is `--gold` (rgb 211 184 120) and the chevron is white:
  - outline (See results);
  - filled (Talk to an expert);
  - the dark nav state;
  - inside the rising-disc hover fill.
- **The chevron is drawn on the circle,** no longer cut out of it. It is the circle's background image (8px, 1.4 stroke, white) over the gold, and the circle's round edge clips it.
- **The v1.35 fly-through stays.** On hover the chevron's background position runs out to the right (+16px), past the circle, and back in from the left. Measured: +14.2px at 0.44, −14.4px at 0.47, centred at the end.
- **Reduced motion:** no animation.

Everything else is as in v1.36. v1.34–v1.36 keep the cut-out variant (the circle in the label colour) for comparison.
