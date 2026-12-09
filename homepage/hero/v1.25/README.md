# Hero v1.25 · The O is the sun, copy from the communication framework (2026-12-09)

Built on v1.24. The first version checked against the collected references and the brand communication framework:
- **Figma Research:** "Directions — moodboards" (node 7243:50, the Shared DNA and three directions) and "Moodboard — Solarpunk" (7230:50).
- **Repo:** `klient/benchmarki.md`, `klient/inspiracje-od-klienta.md`, `klient/research-branding.md`.
- **Client comments in Figma:** summarised in the shared notes.
- **Notion:** "Outshine — Brand Communication Framework".

## From the moodboard

- **The O is the sun.** Moodboard: *"Sun = the gold logo circle. The only light source in every scene — light always comes from the brand."*
  - On load the screen is black, with only the logo's gold O glowing (a copy placed exactly on it).
  - The dawn is built outwards from the O's centre. `sunX/sunY` are now measured from the logo; before, they were a fixed 0.16/0.9.
  - When the rest of the UI arrives, the copy hands over to the logo itself: same place, same colour.
  - The glow is subtle (two soft drop shadows), after the client's note that they liked a "subtle glow" on the O in frame 7243:50.
  - The nav no longer drops in by 8px, so the O does not jump.
  - Reduced motion: no copy, no glow.
- **Hairline rules + corner marks** (Shared DNA "UI"; the client liked the corner marks as "more designed"): the proof bar's hairline gets 9px end ticks, so it reads as a measured rule.
- **Small mono labels** (Shared DNA "UI"): data labels under the results and the mega-menu headings are set in 11px mono caps. This is the fourth text style (H1, L, S, M), within the 3–4 limit.
  - It uses the system mono (SF Mono / Menlo) until a web mono such as DM Mono (named in the moodboard) is added.
- **Colour:** ink `#212121` and cream `#F8F6F0` from the Shared DNA. Cream is the menu panel, ink the dark nav type. The gold stays as in Michał's sketch.
- **Type roles match the DNA:** Hanken for the thesis, UI and numbers; the serif (Redaction) only to finish the H1. *"Sans states the thesis, the serif finishes the thought."*

## Copy from the Brand Communication Framework

- **H1:** "We are as ambitious as our clients." This is the framework's key thought, unchanged.
- **Lede, first line:** "The advertising partner for B2B SaaS and AI companies ready to scale what already works."
  - It follows the positioning: *"the advertising partner for B2B SaaS and AI companies that share its ambition"*.
  - It uses the challenge (*"scale advertising programs that already work"*) and the ownable phrase *scale what works*.
  - It avoids repeating "ambition" right after the H1. The framework says to use the word selectively.
- **Lede, second line:** "Bespoke programs in paid search, paid social, display and ABM, run by the experts you talk to every day and backed by tools we build in-house."
  - It follows *What it does* and the values *An expert in the room* and *Technology with purpose*.
- **Mega menu notes:**
  - Approach: "How we build and run your program, and how we show its impact on growth."
  - Pricing: "A fixed monthly fee. We never charge based on your spend." This is the current Pricing page line. The framework still has the fixed fee as an open question.
  - Our tools: "Purpose-built AI tools, including Outshine MCP: ask questions of your data." Both are ownable phrases from the framework.
  - "Featured result" is renamed "Client result".

## Open

- **The results in the proof bar (~70%, 97%, +220%) conflict with a client comment.** In Figma the client said no to pipeline-lift numbers ("vanity") and to counters. The framework, under Credibility, asks for client results *and clients' own words*. A client quote with name and role is the option that satisfies both. This needs Michał's call.
- The moodboard asks for "real Outshine outputs (reports, MCP answers, search terms) always in view". The hero has none yet; we need material from the client.

Checked at 1280, 1440 and 1920:
- The sun sits exactly on the logo's O at every width (sun at 0.023 / 0.956 at 1440).
- At 1280×720 there is 67px between the lede and the proof bar.
- The mega menu shows the mono headings.
