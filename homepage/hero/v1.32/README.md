# Hero v1.32 · A rising disc on the buttons, partner status in the proof bar (2026-12-09)

Built on v1.31 after Michał's two notes: "Daj partnerów", and a recording of v1.31 asking for a circle only from the bottom and a full disc with no hole.

## Buttons: a rising disc

- **The shape.** A full disc (the logo's O without its hole) rises from the middle of the button's bottom edge, like the sun over the horizon, until it covers the top corners. Leaving sets it back down the same way.
- **Always the same origin,** whatever side the pointer enters from.
- **The label splits cleanly along the disc's edge,** as in v1.31: the covered part is an inverted copy of the label.
- **Timing (`DISC` in the script):** it rises in 0.42s and sets in 0.34s, with an ease-out. An interrupted hover continues from the current size.
  - Measured on the nav CTA at 1280: radius 50px at 120ms, full (82px) at 620ms, gone 450ms after leaving.
- **Colours** are unchanged from v1.31:
  - Primary fills ink (cream in the dark nav state).
  - Secondary fills cream.
- **Reduced motion:** the fill swaps instantly.

## Proof bar: logos left, partner status right

- **Source:** the badges in the current outshine.com footer.
  - Shown: Google Partner Premier 2026, Microsoft Advertising Elite Partner 2026, Meta Business Partner.
  - Not shown: Google Marketing Platform, Google International Growth Agency Program and AICPA SOC. They are also in the footer, but these three are the strongest advertising statuses.
- **Text, not badges.** The official badges are full colour and their guidelines do not allow recolouring, so they would clash with the monochrome bar. The badges themselves stay in the footer.
- **Style:** S (Hanken 14). The platform is white and the status dimmed to 64%, with small dots between.
- **Below 1400px** "Microsoft Advertising" shortens to "Microsoft", so the bar fits at 1280.
- **The scroll cue from v1.31 is gone.**

## Measured

| Viewport | Logos | Partners | Bar end |
| --- | --- | --- | --- |
| 1280×720 | 22–697 | 768–1258 | 1258 |
| 1440×900 | 24–721 | 852–1416 | 1416 |
| 1920×1080 | 32–775 | 1324–1888 | 1888 |
