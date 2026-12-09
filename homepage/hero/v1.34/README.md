# Hero v1.34 · The chevron in a circle on every button (2026-12-09)

Built on v1.33. Michał's new global rule for buttons: the chevron sits in a circle. For the outline button, the chevron is transparent on a white circle. For the filled button, the chevron is white on a black circle.

## The rule

- **The circle.** Every button ends with a 22px circle in the label's colour.
- **The chevron** (8px, 1.4 stroke) is cut out of the circle with a CSS mask (`mask-composite: exclude`), so it shows whatever is behind the button:

  | Button | Circle | Chevron |
  | --- | --- | --- |
  | Secondary (outline, See results) | white | transparent, the frame shows through |
  | Primary (filled cream, Talk to an expert) | ink | cream, the button behind |
  | Primary in the dark nav state | cream | ink |

- **Inside the rising-disc hover fill the colours swap by the same rule,** because the fill is a copy with the swapped colours. The copy's circle sits exactly on the original's (measured: 1227–1249 for both at 1280).
- **Spacing.** The circle sits 9px from the button's end, the same as its distance from the top and bottom: (40 − 22) / 2. The button padding is `0 9px 0 18px`.
- **On hover or focus** the chevron moves 2px right inside the circle (the mask position eases over 0.3s). The circle stays still.

## Measured

| Viewport | Nav CTA | See results | Lede | Proof bar |
| --- | --- | --- | --- | --- |
| 1280×720 | 1094–1258 (links end at 825) | 463–593 × 487–527 | — | 655 |
| 1440×900 | 1251–1416 | 543–673 | — | — |
| 1920×1080 | 1723–1888 | 783–913 | 554–744 | 997 |
