# Hero v1.26 · A client quote instead of numbers (2026-12-09)

Built on v1.25. Michał's decision: replace the results in the proof bar (~70%, 97%, +220%) with a client quote.

## Why

- **Client comment in Figma:** no pipeline-lift numbers ("vanity") and no counters.
- **Brand Communication Framework, Credibility:** "Support claims with specific capabilities, client results and clients' own words."

## What changed

- **The `.facts` list on the right of the proof bar is replaced by a `figure.quote`:**
  - The quote is set in style S (Hanken 14).
  - The attribution is in style M (mono caps, the same label style as v1.25), dimmed to 72% white.
  - Width is `min(30em, 40vw)`, right-aligned on the same margin as the nav CTA.
- **The quote is real:** it comes from the current outshine.com home page (Colin White, Head of Demand Generation, Clearbit).
  - The quote is shortened: the first sentence ("Part of the reason why you hire a specialist is to 'level up' your team.") is left out.
- **Still four text styles:** H1, L, S, M. Style L is now used only in the lede's first line and the mega menu.
- **Everything else as v1.25:** the O as the sun, the hairline with end ticks, the copy from the framework.

## Open

- Clearbit is not among the logos in the hero (those come from the current site: Splunk, Karbon, LeanData, Ansarada, Twilio, dscout, Postman, Redis). A quote from one of those clients would tie the bar together. We need to ask the client for one, with approval to use it.
- The quote is shortened. Confirm with the client that the excerpt is acceptable.

Checked at 1280×720, 1440×900 and 1920×1080. The quote fits in three lines next to the logos, with no overlap and no overflow.
