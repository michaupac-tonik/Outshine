# Hero v1.15 · Nav refinements, cloud billows (2026-12-09)

Built on v1.14, following Michał's notes.

## Navigation

- **Logo width:** the logo is exactly as wide as the CTA (156px at 1440, set in JS from the CTA's width), so the cluster is symmetric around the centre. Checked: 358px margin on both sides at 1440.
- **Starting gap:** larger, 8 → 20px between elements in the centred cluster.
- **Smaller pills:**
  - Height 48 → 42px.
  - Tighter padding.
  - Type 15 → 14px.
- **Lighter type:** one weight lower, Hanken 500 → 400.
- **CTA:**
  - No light edge any more.
  - The gold is more transparent (`rgba(230,198,128,.62)`), so the backdrop blur shows through.
  - New icon: the "O" ring from the logo, in front of the label.

## Wind on hover

The fine swirl of v1.14 did not read with the dither and reached the figures' feet. It is now `whirlMode: 1`:

- **Large, slow billows** at the scale of the cloud's own evolution: a noise warp with a slight turn, centred on the cursor. It moves the cloud only.
- **Wider protection:** the figures plus a band under their feet (1.55–2.1 × the protect ellipse) are never sampled from or moved. Checked: 0 of 17,500 pixels in the figures/feet area change at full strength.
- **Timing:** delay 0.25 s, eases in over about 1.5 s, dies down over about 2 s. The centre trails the cursor.

v1.14 keeps its swirl: `whirlMode` defaults to 0.
