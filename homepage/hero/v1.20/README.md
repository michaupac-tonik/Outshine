# Hero v1.20 · Client logos (2026-12-09)

Built on v1.19. The client names in the bottom row are replaced with real logos.

## Logos

- **Source:** the "Trusted by industry leaders" strip on outshine.com (Webflow CDN, the largest 1200×700 originals), downloaded with Michał's approval on 2026-12-09.
- **Clients:** Splunk · Karbon · LeanData · Ansarada · Twilio · dscout · Postman · Redis. This is the current site's list. It differs from the one in structure v3.11 (Airbyte, PandaDoc, Vercel, Augment Code and Chainguard are not on the site).
- **Processing:**
  - The originals are colour or dark marks on white JPG/WebP.
  - Each became a white PNG with alpha taken from the ink (distance from white), trimmed to the mark and stored 120px high in `img/clients/`.
  - Inner knock-outs (the Twilio dots, the Postman figure) stay transparent.
- **Optical sizing:** every logo gets the same visual area, `height = 36px / √(aspect)`, capped at 28px. So Ansarada sits at 12px and Postman at 28px, while the rest are 16–21px. Opacity is .86, and 1 on hover.

Checked at 1280 and 1440: the row ends at least 78px before the actions.

## Open points

- **Quality:** these are rasters made from flattened artwork. For production we want SVGs from the clients or their brand kits.
- **LeanData:** "Lean" was grey in the original, so it comes out lighter than "Data".
- **Client list:** which one goes live, the site's or the structure's, is still open. The named results above the line (Airbyte, Redis, Splunk) come from the structure.
