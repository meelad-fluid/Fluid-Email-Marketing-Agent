# Designing a client's pop-up (Meelad, 2026-12-03)

A pop-up is designed like a flow: **four separate designs, one per step**, each one clean panel,
reviewed behind one link with a "Go to step #" bar, exactly like Welcome Email #1–#4. Never build
a pop-up as an email with the steps stacked inside it, and never as loose graphic slices.

The copy comes from the client's flow strategy (the pop-up section of strategy/flow-strategy.md or
flow-plan.md: offer, the step-1 question and its 3 answers, the profile property, consent text).
Don't invent a different offer or question.

## The four steps

| # | Design folder | Right side holds |
|---|---|---|
| 1 | `designs/<date>-popup-step-1-question` | Offer headline ("Want 10% off?"), one short line, the question, **3 answer buttons** (the 3 answers from the strategy, each its own button) |
| 2 | `designs/<date>-popup-step-2-email` | "Where should we send it?" style headline, one line on what they get, **email field**, button ("Send My 10% Code"), small decline link ("No thanks") |
| 3 | `designs/<date>-popup-step-3-sms` | Why text too (restocks, first access, faster offers), **phone field**, button, decline link ("No thanks, email is enough"), the **SMS consent text** in small type under it |
| 4 | `designs/<date>-popup-step-4-confirmation` | "You're in." + the code is on its way (or the code itself if shown on screen), one button ("Start Shopping") |

README title for each: `# Pop-up Step #<n> — <step name>` (e.g. "Pop-up Step #2 — Collect Email").
That title is what groups the four into one review link. Status line as for any design.

## The layout (every step)

One panel, **600 × 500px** (it exports at 2x = 1200 × 1000, the pop-up size Alia/ConvertFlow use).

- **Left half (300px): a full-bleed photo**, edge to edge, no frame or text on it. A **different
  photo on every step** (product line-up, lifestyle, the product in use, a texture), so each click
  feels like a new screen. RUO peptide clients: packaging, vials, lab only (no people).
- **Right half (300px): the copy and the input**, centered, on a solid brand color (dark or light
  from the brand kit), generous padding (~28px sides):
  1. Logo, small, at the top (optional on steps 2–4 if the panel is tight; keep it consistent).
  2. Headline: brand display font, big (26–34px), 1–3 lines. The offer is in it on step 1.
  3. One short line under it (15–17px). Never a paragraph.
  4. The input: answer buttons (step 1), an email field (step 2) or a phone field (step 3).
     Fields are clearly fields (white box or underline + label/placeholder), full width of the column.
  5. One primary button, full column width, 44px+ tall, brand accent color, cased like the brand's
     site buttons.
  6. Decline link under it, small and underlined ("No thanks").
  7. Fine print last (consent on step 3, research-use line for RUO brands), 11px, readable contrast.
- Optional: a thin 4-segment progress bar at the top of the right side, the current step lit.
- No close "×", no browser chrome, no page behind it: just the panel.
- Same background color, fonts and button style on all four steps; only the photo and copy change.

## Copy

Short and plain (Fluid QC applies): headline says the point, one line of support. Answers on step 1
are 1–4 words each (or "I want to …" if that's the brand's voice). The decline link can have a little
personality ("Nah, I'll pay full price") if the brand voice allows it.

## Building it in Alia / ConvertFlow

The left photo is uploaded as the step's image; the right side is built as native text, field and
button elements using the copy in each README. Each README lists: the photo file, the headline,
the line, the fields/answers, the button text, the decline text, the fine print, and (step 1) the
profile property the answer is saved to.

## Examples

`popup-examples/` holds three full 4-step sets that follow this layout (internal reference only:
layout and pacing, never their copy, products or look, and never mention them to a client):
- `driven-ones-step-1..4`: dark tech panel, progress bar, checkbox-style answers, underline fields.
- `nwtn-step-1..4`: deep green panel, cream block buttons, label + underline fields, all caps type.
- `algorx-step-1..4`: charcoal panel, bold caps headline with an accent-colored offer, white rounded
  fields, red buttons, playful decline links.
