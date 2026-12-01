# Dolce Superfoods · 15% off Plinko pop-up (Alia build sheet)
Status: draft for the team to build in Alia's editor. Alia's API only reads (stats, segments), so this can't be created from the bot.
Preview: `preview.html` in this folder (open it in a browser and tap through it).

**Offer:** 15% off the first order, code **DOLCE15** (the code in the flow strategy's offer ladder; it drove 458 orders in 90 days). One-time purchases only, doesn't combine. Under the 20% max.

## Game setup
- **Type:** Plinko
- **Buckets:** 5, all labeled **15% OFF**, all set to the same reward (DOLCE15). Every drop wins. No fake bigger prizes the ball can't land on.
- **Code:** static DOLCE15 (keeps the welcome flow copy right). If Alia generates unique codes instead, set them to 15%, first order, one-time purchases, no combining, and tell us so we update the welcome emails.

## Steps (copy is final, plain, third-grade level)
| # | Headline | Text | Button / fields |
|---|---|---|---|
| 1 Game | Drop the ball for 15% off | Every slot wins. It takes two seconds. | Drop The Ball |
| 2 Email | You won 15% off! | Where should we send your code? · small: For your first order of one-time purchases. | Email field · Claim My 15% Off |
| 3 Question | What are you stocking up on? | Tap one so we send you the right tips. | Matcha / Cacao and baking / Smoothie boosts |
| 4 SMS (skippable) | Want it texted to you too? | Restock reminders and first dibs on sales. A few texts a month. | Phone field · Yes, Text Me · No thanks, email is fine |
| 5 Done | You're in. | Here's your 15% off code. It's in your inbox too. | Code DOLCE15 (copy button) · Start Shopping |

SMS consent line under step 4: "By tapping Yes, Text Me you agree to get recurring automated marketing texts from Dolce Superfoods at this number. Consent is not a condition of purchase. Msg and data rates may apply. Reply STOP to cancel."

## The question (important)
Save the answer to the Klaviyo profile property **`stocking_up_on`** with these exact values: `Matcha`, `Cacao and baking`, `Smoothie boosts`. The new welcome flow ("FC | FC | Welcome Flow (Fluid rebuild)", draft) splits on it to send the matching Email #1. It comes right after the email step, so people who skip SMS still answer it.

## Look
- Background cream #F9F8F4, buttons and ball orange #E03400 with white text, 8px corners, ink #1D1D1D text
- Board: matcha tint #E4EACF with dark green pegs #3F5A17
- Headlines Bigola Display, body Karl (files in `../../brand/fonts`), logo `../../brand/assets/logo-dark.png`
- Matcha bowl cutout on the win and done steps: `../../brand/assets/bowls/bulk-organic-matcha.png`
- Buttons in Title Case (the site's casing)

## Where and when
- Desktop and mobile; show after 6 seconds or 40% scroll, whichever comes first
- Don't show to existing subscribers or customers, or on checkout/cart
- After close: minimized orange tab "Get 15% Off" bottom-left; reshow after 3 days
- Send sign-ups to Klaviyo on a new list "Pop-up | Plinko 15" and swap the welcome flow trigger from "Newsletter" to that list

## Before it goes live
- [ ] DOLCE15 still active in Shopify with the rules above
- [ ] `stocking_up_on` saving to Klaviyo (test sign-up, check the profile)
- [ ] Welcome flow trigger swapped and the flow approved/turned on by the team
- [ ] Phone/SMS consent syncing to Klaviyo SMS
