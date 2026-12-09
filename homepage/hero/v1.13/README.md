# Hero v1.13 · Nav pills (2026-12-09)

Base: v1.11 (the dawn built by the dither, light spreading in a circle, chosen over the layers of v1.12). This version adds the navigation.

## Navigation

The structure follows v3.11: Services ▾ · Results · How we work ▾ · About ▾, and the "Talk to an expert" action. The bar is made of three separate pills:

1. **Logo:** a placeholder wordmark "Outshine" in Hanken (no logo file in the repo yet).
2. **Links:** one pill. The ▾ items are buttons (`aria-expanded`); the dropdowns come later.
3. **CTA:** "Talk to an expert", a darker glass pill with a small amber dot.

### Motion

- **On load:** the pills sit side by side at the centre, 8px apart. They arrive with the light: they fade in over the end of the dawn.
- **On scroll:** they spread to full width. The logo goes to the left margin, the links stay centred and the CTA goes to the right margin. The spread is complete after 35% of a viewport of scroll and is eased.
- **Margins:** clamp(16px, 1.7vw, 32px), so 24px at 1440 and 32px at 1920. Checked at 1280, 1440 and 1920.
- `prefers-reduced-motion`: the pills jump straight to the spread layout once you scroll.

### Glass

References: integratedbio.com (separate pills) and the tinted window of diabrowser.com.

- **Tint:** a warm cream taken from the sky, `rgba(246,236,222,.46)`.
- **Blur:** `backdrop-filter: blur(18px) saturate(1.35)`, so the dither underneath turns into a soft, coloured glow.
- **Edges and depth:** a thin light inner edge and a soft warm shadow.
- **CTA:** a dark warm glass, `rgba(33,25,19,.72)`.
- `prefers-reduced-transparency`: near-opaque fills.

Pills are 48px high with a 14px radius. Type is Hanken 500 at 15px.

## Still to do

- The dropdown menus.
- The real logo.
- The H1, the lead and the CTAs of the hero.
