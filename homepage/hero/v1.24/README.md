# Hero v1.24 · Light nav, editorial mega menu, three text styles (2026-12-09)

Built on v1.23. Michał's notes:
- the pills feel heavy; try a light menu with an editorial mega nav (reference: lightspark.com);
- align the lede left;
- See results looks like an isolated element;
- the bottom bar is too dense;
- too many text styles; keep 3–4.

## Text styles: three for the whole hero

- **H1:** Hanken / Redaction, as in the sketch.
- **L, 22/1.3 Hanken 400:** the question, the numbers, the mega-menu items.
- **S, 14/1.45 Hanken 400:** the nav, the description, labels, links, mega-menu headings and notes.

Hierarchy inside a style comes from colour (white, white .82, white .72; ink, #6f675f, #8a8178), not from extra sizes or weights. The gold caps labels and the 500 weight are gone.

## Navigation

- **No pills, no backgrounds:** plain S type on the page margins, after lightspark.com.
  - The logo is on the left (128px, gold).
  - The links are centred on the page, on the same axis as the H1.
  - "Talk to an expert" is on the right, as a text link with the gold ring.
- **Hover:** a hairline grows under the label. It stays while that menu is open.
- **The v1.13–v1.23 cluster-and-spread scroll motion is removed.** The nav stays on the margins from the start.
- Over the light section after the flight (past 78% of the track) the nav turns dark.

## Mega menu

A light panel (`--light`, the next section's colour) drops from the top edge across the full width, on the same 12 columns as the page. The page underneath dims and blurs slightly, and the nav turns dark while the panel is open.

- **Services:**
  - Channels: Paid search · Paid social · Display & programmatic · ABM.
  - Foundation: Analytics · Attribution & reporting.
  - Around the campaigns: Strategy · Creative production.
  - Featured result: "~70% more pipeline, year over year", Airbyte, Read the case study.
- **How we work:** four columns, each a title in L with a one-line note in S.
  - Approach: how we plan, run and report.
  - Pricing: a fee with nothing on top, flexible terms.
  - Our tools: AI for competitive signals, markets and brand presence.
  - Partners: Google Premier Partner, Microsoft, LinkedIn, Meta.
- **About:**
  - Company: About us · Team · Careers.
  - Read and talk: Blog · Contact.
  - Trust: Security · SOC 2 report.
- **Behaviour:** the menu opens on hover (with a 180ms grace period) or on click/Enter, with `aria-expanded` and `aria-controls`.
  - Escape closes it and returns focus to the button. A click on the dimmed page also closes it.

The notes follow outshine.com and structure v3.11. The copy is not final.

## Hero content

- **Lede:**
  - It is left-aligned on the H1's left edge (26.6%), under the H1, and follows it down.
  - "See results →" closes the description as an inline link (white, gold underline, the arrow nudges on hover). It belongs to the sentence instead of standing apart as a button.
- **Bottom bar, quieter:**
  - The hairline is white at .28 instead of gold, and there is more space above and below it.
  - The logos are 15% smaller.
  - The results are in L and S (22 + 14) instead of 30–44px numbers.

Checked at 1280, 1440 and 1920:
- 1280×720: the lede ends 114px above the bottom bar, and there is a 77px gap between the logos and the results.
- All three menus open and close on hover, click, Escape and the dimmed page.
- The nav turns dark over the light section and back.
