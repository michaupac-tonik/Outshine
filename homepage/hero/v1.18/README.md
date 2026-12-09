# Hero v1.18 · Dropdowns and hero content (2026-12-09)

Built on v1.17. A first working pass: the dropdowns, the hover states and the rest of 01 Opening. All of it is to be refined later.

## Navigation

### Dropdowns

Items come from structure v3.11 (00 Navigation, 07 What we do, 12 Footer):

- **Services:** three columns.
  - Channels: Paid search · Paid social · Display & programmatic · ABM.
  - Foundation: Analytics · Attribution & reporting.
  - Around the campaigns: Strategy · Creative production.
  - That makes the 8 service pages.
- **How we work:** Approach · Pricing · Our tools (`/ai-for-advertising`) · Partners.
- **About:** About us · Team · Careers · Blog · Contact.

The URLs are placeholders that follow the page names.

### Look and behaviour

- **Panels:** dark warm glass `rgba(34,26,19,.52)`, blur 16px, a gold hairline and radius 20. Column labels are in gold caps.
  - They are separate fixed elements, because a backdrop blur nested inside the pill's own blur could not blur the page.
  - They follow the pill as it moves on scroll and are clamped to the viewport.
- **Opening and closing:**
  - Opens on hover, with a 160ms grace period to reach the panel, or on click/Enter (`aria-expanded`, `aria-controls`).
  - Escape closes it and returns focus. A click outside closes it, and so does hovering the logo or Results.
- **Motion:** fade + 6px drop.

### Hover

- **Nav links:** a thin gold line grows under the label. It stays while that dropdown is open.
- **Dropdown items:** gold text on a light glass row.
- **Buttons:** lighter gold, or a lighter glass for the outline one.

## Hero content (01 Opening)

- **H1, per Michał's sketch:** "We are as ambitious / as our clients."
  - Line 1 in Hanken Regular, line 2 in Redaction Regular set to the right.
  - 64px at the sketch width, fluid `clamp(48px, 4.52vw, 88px)`, line height 0.776, tracking −0.69px. Positions as in the sketch.
  - The Redaction line develops with the light: each letter steps from Redaction 100 to Regular, as in v1. It starts once the dawn is 70% through.
- **Along the bottom, the rest of 01 Opening:**
  - Left, a glass card with:
    - the question "Are you ready to scale advertising that already works?" in Redaction 20px;
    - the promise and what Outshine does in Hanken 14px. The copy follows the structure's direction and is not final.
  - Right, the actions: "See results" (outline, gold hairline, `#results` → 04) and "Talk to an expert" (gold, ring icon).
- **Timing:** everything arrives with the light (`--ui`) and leaves before the flight. It fades and lifts over the first 7% of the scroll track.
- **Checked at 1280, 1440 and 1920:** no overlaps, the H1 sits under the cloud as in the sketch.

## Open points

- **Fonts:** the client noted that mixing sans and serif "screams AI", especially with italics. The sketch mixes them without italics, so it is kept as drawn. Worth a look.
- **Contrast:** white on `#D3B878` stays low (about 1.9:1).
