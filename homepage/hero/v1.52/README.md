# Hero v1.52 · Mega menu in section 3's language

Base: v1.50d (the final hero, with section 2). Only the open navigation changed; the hero and section 2 are as in v1.50d.
Address: `http://localhost:4330/hero/v1.52/`

Source of the rules: `homepage/STYLE-RULES.md` (section 03, branch `feat/clients-section`).

## What changed

1. **Hover chevron (rule 5.5).** The gold chevron that only faded in is replaced by the small grey one (5px, 2px stroke, stone) that comes in from behind the row's text, same timing as in section 3 (`.35s` fade after `.1s`, `.6s` slide). Text does not move: in the menu the descriptor sits under the title, so there is no right-aligned descriptor to slide aside.
2. **No lines.** All hairlines between rows and around the lists are gone. Rows are banded (every second row a faint tint) and tint darker on hover.
3. **One radius.** Rows and the client-result card are 8px. The shell stays 20px (the v1.43b decision, after solidroad.com).
4. **8px rhythm.** Row padding 16 / 48, panel padding 32 / 24, heading gap 16, descriptor gap 4, card padding 24 (were 15, 28, 12, 2, 20).
5. **Painted background in the Services card.** The card "~70% more pipeline" (kept as is) now sits on the hero's picture, dithered with the same look (`LOOK`), cropped to the cloud and figures (focus .56 / .40, zoom 2.4), washed 50% toward cream so ink type holds. One canvas, drawn once, no motion. Card text is ink, link underline ink (gold on hover).

Descriptor colour darkened from `#7a7168` to `#6f665d` for contrast.

## Measured (1440x900)

Shell 1377 x 407 with Services open; card 318 x 343; rows 77px high. Card picture luminance 127 to 241, mean 216 (text sits on the light part).

## v1.52b · Review notes (Michał)

- **Crop of the card picture:** focus .66 / .74, zoom 2.4: the cloud is visible, the figures are out of the frame (was .56 / .40, figures on the right).
- **Lines are back** instead of banded blocks: a 1px hairline (`rgba(33,33,33,.14)`, section 3's) between rows and above each list. The hover tint stays; the banding is gone. Rows have no radius any more; the card keeps 8px.
- **List headings** (Channels, Foundation, Company, Trust, ...) are in Redaction 22px, ink-2 (were Hanken 14, grey). A trial of Redaction as the voice face.
- **Nav pills with the menu open:** a hovered or open tab stays light (cream). Before, the translucent light pill sat over the dark shade and read as dark under the ink text.

## v1.52c · No hover tint

A hovered row no longer gets a background: only the grey chevron comes in from behind the text (and on keyboard focus). The row transition on background is removed with it.

## v1.52d · "Read the case study" is the tertiary button

The link in the client-result card is now section 3's tertiary button (STYLE-RULES 4): no outline or fill, the label underlined at rest with the underline running out to the right on hover, a black 22px circle with the white chevron (the chevron flies through on hover, as in every button). The rising disc is not applied to it (`discButton` skips `.btn-tertiary`).
