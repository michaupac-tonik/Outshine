# Hero v1.16 · White nav, complementary CTA (2026-12-09)

Built on v1.15, following Michał's notes. v1.15 is the dark-text version to compare with.

## Navigation

- **White type and logo** (`#fffdf9`), for lightness.
  - The pill glass gets a deeper warm tint, `rgba(92,72,52,.26)` with the same blur, so the white holds on the light sky.
  - A very soft warm shadow behind the type and the logo helps it read.
- **CTA:** the complement of the brand gold `#BFA772`: same lightness and saturation, hue 41° + 180° = `#728ABF`, a muted blue. Glass at 72% with white type and the "O" icon.
- **Gaps:** larger, 20 → 32px between the logo, the links and the CTA in the starting cluster.
- **Logo:**
  - The box stays as wide as the CTA; the logo inside is smaller (104px).
  - Centred in its box when clustered, it slides to the left margin as the pills spread.

## Wind on the cloud

Stronger: strength 2.4 (was 1), radius 0.17, a little faster. The figures and their feet stay untouched. Checked: 0 pixels changed in that area at full strength.

## Notes

- White on the light sky is low contrast, the logo in particular, since it has no pill behind it.
- White type on `#728ABF` is about 3.4:1, below AA for 14px text.
- To check by eye. If we keep white, the CTA colour may need to be a little deeper.
