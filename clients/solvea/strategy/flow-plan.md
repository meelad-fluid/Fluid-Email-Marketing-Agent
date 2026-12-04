# Solvéa — Flow plan
_Core flow system: 22 emails + 7 SMS · Replenishable version · From: Claire from Solvéa (proposed) · Status: needs approval_

**The plan in one line:** keep the flows that earn, fix the offers and the post-purchase coaching, add SMS everywhere, and build the missing Site Abandonment flow.

**What's live today** (Klaviyo, last 60 days)
- FC | Welcome · $5,193 · $0.12 per recipient · email only
- FC | Abandoned Checkout · $3,246 · $0.24 · best flow
- FC | Post Purchase · $2,504 · $0.07 · likely fires on every refill
- FC | Abandoned Cart · $925 · $0.12
- FC | Browse Abandonment · $650 · $0.04 · weakest
- FC | Winback · $0 in 60 days
- No SMS in any flow · no Site Abandonment · no Sunset

**Status key**
- **Keep:** live and doing its job; leave as is
- **Fix:** live, but needs the changes listed
- **Build:** doesn't exist yet
- The audit gives flow-level numbers only; email-level calls get confirmed when we open each flow in Klaviyo

---

## Offer ladder (all proposed, for approval)
- **Welcome (W):** Buy 1 Get 1 Free on the NAD+ serum + free shipping + 90-day guarantee (existing offer, no code)
- **Welcome #5 upgrade:** SOLVEA10, an extra 10% off on top of BOGO for 24 hours
- **Browse:** no code; BOGO and the guarantee do the work
- **Abandoned Cart mystery:** "up to 20% off" teaser, real 10% (code MYSTERY10; RECOVER10 already proves 10% works)
- **Post-purchase:** the $14.99 subscription refill leads; SOLVEA10 as the fallback
- **Winback:** SOLVEA20, the 20% ceiling
- **Retire:** RECOVER40 and RECOVER60 (above the 20% max)
- Codes never stack with each other

## Flow rules
- A purchase exits Welcome, Site, Browse and Cart flows
- One retargeting flow at a time: Cart beats Browse, Browse beats Site
- Re-entry off for Welcome, on for abandonment flows
- SMS only to contacts with SMS consent
- Glow Strips content always carries the FDA disclaimer
- Cosmetic language only; no unverified stats

---

## Pop-up (4 steps) · Fix
_Live as FC | Pop-UP Form Mobile and Desktop. Add the question step and the SMS step._

1. **Question:** "Want a free bottle?" · "What would you love to see first?"
   - Firmer face and neck → NAD+ serum
   - A healthy glow → Glow Strips
   - Fuller-looking hair → Scalp Serum
2. **Email:** "Where should we send it?" · Buy 1 Get 1 Free on your first order, plus our week-by-week results guide · Continue
3. **SMS:** "Want it texted to you too?" · Refill reminders and early access, a few texts a month · Yes, text me / No thanks, email is fine · consent line
4. **Confirmation:** "You're in." · Your free bottle is waiting: Buy 1 Get 1 Free + free shipping · Shop the Serum
- Why this question: it maps each subscriber to one of three approved products, and the answer feeds every campaign
- Stored as `popup_goal`

## Welcome Flow (7 emails + 2 SMS) · Fix
_Live, email only, $0.12 RPR on 44,348 recipients. Add the 3-way split, both SMS and the 24-hour upgrade._
- Trigger: added to Email List · filter: placed order 0 times since starting · re-entry off

**Email #1 (Option 1: firmer face and neck)** · Immediately · Fix
- Topic: Welcome to Solvéa. Your free bottle is waiting.
- Buy 1 Get 1 Free on the NAD+ serum, face and neck
- Mission in one line; 3 products: NAD+ serum, Copper Peptide, Glow Strips
- Guarantee and free shipping

**Email #1 v2 (Option 2: a healthy glow)** · Immediately · Build
- Topic: Welcome to Solvéa. Glow, no pills required.
- Lead with Glow Strips, then the NAD+ serum; FDA disclaimer

**Email #1 v3 (Option 3: fuller-looking hair)** · Immediately · Build
- Topic: Welcome to Solvéa. A routine for your scalp, too.
- Lead with Scalp Serum (no regrowth claims), then the NAD+ serum

**SMS #1** · After Email #1 · Build
- "Welcome to Solvéa! Your Buy 1 Get 1 Free is waiting on the NAD+ serum, free shipping included. [link]"

**Email #2: A note from the founder** · 4 hours · Plain text · Fix
- Why Solvéa exists: trending actives without the luxury markup
- The decision made on purpose: naming the actives instead of a "proprietary blend"
- Invite a reply; soft BOGO reminder
- Needs: the founder's name

**Email #3: What people are saying** · 1 day · Fix
- Verified reviews in situation → problem → what they noticed
- "Expectations should fit the product": an honest timeline
- 4.6/5 from 803 reviews (site)

**Email #4: Where to start** · 1 day · Fix
- The four products, one line each on what it does in her routine
- NAD+ serum as the easy first step

**Email #5: Your offer just went up, for 24 hours** · 1 day · Build
- BOGO + SOLVEA10 for 24 hours (proposed)
- The subscription at $14.99 a refill

**SMS #2** · After Email #5 · Build
- "24 hours only: an extra 10% off your Solvéa BOGO with SOLVEA10. [link]"

## Site Abandonment Flow (2 emails) · Build
_Not live today._
- Trigger: Active on Site · no product view, cart or checkout · not in another retargeting flow · re-entry 7 days

**Email #1: Were you just checking us out?** · 2 hours · Build
- Face-and-neck, named actives, ~$10 a bottle
- Quick answers: shipping, guarantee, sensitive skin
- No new code

**Email #2: The one everyone starts with** · 1 day · Build
- The NAD+ serum first, then the other three, one line each

## Browse Abandonment Flow (3 emails + 1 SMS) · Fix
_Live, $0.04 RPR, lowest in the account. Make it about comparison and trust._
- Trigger: Viewed Product · no cart, checkout or order · re-entry 7 days

**Email #1: Still thinking about it?** · 2 hours · Fix
- Dynamic viewed product
- Why it beats the $45–$80 alternatives: same actives, ~$10 a bottle, 90 days to decide

**Email #2: Everyone is loving Solvéa** · 1 day · Fix
- Reviews for the viewed product
- The guarantee, even on an empty bottle; free shipping

**SMS #1** · After Email #2 · Build
- "Still thinking about the [product]? 90-day money-back guarantee, even if the bottle's empty. [link]"

**Email #3: Your free bottle is still here** · 1 day · Fix
- BOGO reminder, one button
- No code (keeps discounts for the cart flow)

## Abandoned Cart Flow (4 emails + 2 SMS) · Keep the flow, fix the offers
_FC | Abandoned Checkout is the best flow ($0.24 RPR): it becomes the core cart flow. Replace the 40% and 60% codes with the mystery 10%._
- Trigger: Started Checkout · placed order 0 times since starting · re-entry 1 day
- FC | Abandoned Cart (added-to-cart trigger): keep, cap codes at 20%, and exclude anyone already in the checkout flow

**Email #1: I think you forgot this** · 30 minutes · Keep
- Headline → button → cart table → button; no discount

**SMS #1** · After Email #1 · Build
- "You left your Solvéa order behind. It's saved here: [checkout link]"

**Email #2: Here's what people are saying** · 1 day · Fix
- Reviews for what's in the cart
- Add Glow Strips as the attach item
- Shipping times and the guarantee

**Email #3: Grab your mystery discount** · 1 day · Fix
- "Up to 20% off" teaser, MYSTERY10 reveals 10% at checkout (replaces RECOVER20/40/60)

**SMS #2** · After Email #3 · Build
- "Your mystery discount is ready. Use MYSTERY10 before midnight tomorrow: [checkout link]"

**Email #4: Last chance for your mystery discount** · 1 day · Fix
- Expires at midnight; cart table; one checkout button

## Post-Purchase Flow (4 emails + 1 SMS) · Fix
_Live, $0.07 RPR on 33,772 recipients. Filter to first orders only, and retime it around delivery and the 26-day refill._
- Trigger: Placed Order · filter: placed order = 1 over all time · re-entry off
- Timings changed for Solvéa: delivery takes 5–9 business days, and results show from week 2

**Email #1: Thank you** · 5 minutes · Plain text from the founder · Fix
- Thanks for trusting us
- Ships in 1–3 days; US 5–9 business days, international 7–14
- Questions go to hello@trysolvea.com, before anything else

**Email #2: How to get the best results** · 7 days (around delivery) · Build
- 3–4 drops, morning and night, face and neck, upward strokes
- What to expect: first few uses, week 2, weeks 4–8
- Below the teaching: the subscription at $14.99 a refill

**SMS #1** · 14 days · Build
- "Week 2 with your Solvéa serum: this is when firmness usually starts to show. Morning and night, face and neck. Questions? hello@trysolvea.com"

**Email #3: How's week 3 going?** · 21 days · Plain text from the founder · Build
- Ask for a review now she's formed an opinion
- Invite a reply if something's wrong (catch it before a chargeback)

**Email #4: Picked for you: the Glow Strips** · 24 days · Fix
- NAD+ serum → Glow Strips, then Scalp and Copper Peptide
- Add it to the next refill (ships day 26)
- SOLVEA10 as the fallback for non-subscribers; FDA disclaimer

## Winback Flow (2 emails + 1 SMS) · Fix
_Live but earned $0 in 60 days. Retime it to one-time buyers past the refill point._
- Trigger: Placed Order · first-time customers · placed order 0 times since starting
- Wait: 60 days (a BOGO order is two bottles; to confirm with the client)

**Email #1: We miss you** · 60 days · Fix
- What's new since they left: Glow Strips
- Reorder block with the NAD+ serum
- SOLVEA20 (proposed); an easy reply if something went wrong

**SMS #1** · After Email #1 · Build
- "It's been a while! Come back to Solvéa with 20% off: SOLVEA20. [link]"

**Email #2: Your offer expires soon** · 5 days · Fix
- Same code, clear expiry
- The subscription so the routine doesn't lapse again

---

## Recommended extra: Sunset flow (3 emails) · Build
- Opens are 20% and much of the list comes from paid traffic (brief)
- Trigger: no opens, clicks or orders in 120 days
- We miss you → last chance → plain-text "should we stop emailing you?"
- Non-confirmers are suppressed to protect inbox placement

## Totals
- **Emails (22):** Welcome 7 · Site 2 · Browse 3 · Cart 4 · Post-purchase 4 · Winback 2
- **SMS (7):** Welcome 2 · Browse 1 · Cart 2 · Post-purchase 1 · Winback 1
- **Keep:** Abandoned Checkout #1
- **Fix:** Pop-up, Welcome, Browse, Cart offers, Post-purchase, Winback
- **Build:** Site Abandonment, all 7 SMS, Welcome #1 v2/v3 and #5, Sunset
