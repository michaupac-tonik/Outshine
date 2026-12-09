# Hero v1.19 · Proof in the hero (2026-12-09)

Built on v1.18. 01 Opening and 02 Proof strip are joined along the bottom of the frame.

## Fonts

Redaction and Hanken Grotesk, as Michał sent them. The files are identical to `../v1/fonts/` (checksums match), so the hero already used them. This was confirmed in the browser: Hanken 100–900, Redaction Regular and the Redaction 100/70/50/35/20/10 cuts all load.

## Bottom of the frame

- **Row A**
  - Left: the question and what Outshine does, now plain white type with no frame. The question is in Redaction 26px, the description in Hanken 15px.
  - Right: three named results from structure v3.11 (04 Results): Airbyte ~70% YoY pipeline · Redis 97% QoQ ARR · Splunk +220% pipeline revenue. The number is in Redaction, the client and metric in Hanken 12px with the client name in gold.
- **A gold hairline** across the full width.
- **Row B**
  - Left: "Trusted by", then the client names from 02 Proof strip (Airbyte · Redis · Splunk · PandaDoc · Vercel · Augment Code · Chainguard · Twilio). They are set as a text wordmark for now; real logo files (white SVG) are still needed.
  - Right: the actions, See results and Talk to an expert.
- A soft text shadow and a deeper bottom fade in the background (`bottomSize` .5, `bottomStrength` .34) keep the white type readable. The fade goes as the flight starts, as before.

Checked at 1280, 1440 and 1920: no overlaps with the H1, and the logos never reach the buttons.

## Open points

- **Logos:** we need SVGs from the client or brand kits. Licence terms differ per brand, so they should not be pulled from icon sets.
- **Results:** the numbers need checking against the case studies before they go live.
