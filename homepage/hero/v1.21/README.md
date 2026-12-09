# Hero v1.21 · One grid, Redaction for the H1 only (2026-12-09)

Built on v1.20. It answers three notes from Michał: the logos lacked optical balance, Redaction should be used only in the large H1, and the layout felt a little chaotic.

## Logos: optical balance

v1.20 sized the logos by their bounding box only. v1.21 also accounts for how much ink each mark has:

`height = 36px × aspect^-0.45 × (ink coverage / 0.36)^-0.3`, max 26px

- Ink coverage was measured on each PNG.
- Dense marks such as Ansarada, Redis and dscout get smaller. Light, open marks such as Karbon and Splunk get larger.
- Heights: Splunk 22.6 · Karbon 25.2 · LeanData 19.9 · Ansarada 12.2 · Twilio 20.8 · dscout 16.4 · Postman 26 · Redis 19.4.
- LeanData's grey "Lean" was lifted to full white, so the mark reads as one piece.

## Type

Redaction is now used only for the H1's second line. The question, the results and the labels are all in Hanken.
- Question: 22/1.25.
- Description: 15/1.5.
- Results: 30–44px with tabular lining figures and −0.03em tracking. Labels: 13px.

## Layout: one grid

The bottom of the frame now sits on a 12-column grid with 24px gutters, between the same margins as the nav.

- **Row 1, top-aligned:** the question and description in cols 1–5; three results in cols 7–12, two columns each.
- **A gold hairline** across all 12 columns.
- **Row 2, centred:**
  - The logos are spread evenly over cols 1–8.
  - The actions are right-aligned in cols 9–12.
- **Removed:**
  - the "Trusted by" gold caps label;
  - the gold client names in the results;
  - the mixed serif and sans sizes.

There are now two alignment lines (the top of row 1 and the centre of row 2) and two edges, the same as the nav.

Checked at 1280, 1440 and 1920. At 1280×720 there is a 73px gap between the H1 and the copy, and no overlaps.
