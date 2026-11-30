# The Precision Peptide Company: Flow strategy
_Updated 2026-11-30 · Pop-up + 6 flows · 20 emails (+3 Welcome #1 versions) + 7 SMS · Platform: Customer.io_

Status: draft · needs approval · goes live once each flow is built in Customer.io

**The point:** every flow sells the nine prescription protocols on the website, grouped by what people come for: weight loss, performance and longevity. A clear 15% first-month offer does the closing at the moments people hesitate. No merge tags in the copy.

## Who we're talking to
- **The price checker:** has priced semaglutide or tirzepatide on five sites and wants to know which one has a real clinician behind it
- **The careful first-timer:** stops at the last step because they aren't sure who reads the intake
- **The private buyer:** doesn't want anyone guessing what's in the box
- **The researcher:** has read about NAD+, MOTS-c or BPC-157 and wants a clinician, not a forum, to decide

## The three groups (pop-up + Welcome)
- **Weight loss:** Semaglutide (from $159.67/month) and Tirzepatide (from $233/month)
- **Performance:** Sermorelin ($199), BPC-157 ($139) and TB-500 ($125)
- **Longevity:** NAD+ ($179), Epitalon ($199), MOTS-c ($199) and Semax ($249)
- **Not sure yet:** all nine, and the clinician helps pick

## The offers
- **WELCOME15**
  - Where: pop-up + Welcome flow
  - What: 15% off the first month of any protocol
  - Rules: one use per customer, ends 14 days after sign-up
- **PROTOCOL15**
  - Where: Browse #3 + Abandoned checkout #4
  - What: 15% off the first month
  - Rules: ends 72 hours after the email
- **COMEBACK15**
  - Where: Winback #2
  - What: 15% off the next month
  - Rules: ends 7 days after the email
- **Every offer email:** giant 15%, what it's off, the code in a dashed box, the end time, the before and after price, one button
- **Always:** a prescription is still required after clinician review. Free shipping stays on top

## The system at a glance
1. **Pop-up:** 4 steps, asks what they're here for, gives WELCOME15
2. **Welcome:** 5 emails (Email #1 in 4 versions, one per group) + 2 SMS
3. **Site abandonment:** 2 emails
4. **Browse abandonment:** 3 emails + 1 SMS (15% on #3)
5. **Abandoned checkout:** 4 emails + 2 SMS (15% on #4)
6. **Post-purchase:** 4 emails + 1 SMS
7. **Winback:** 2 emails + 1 SMS (15% on #2)

All flows: conversion goal = `order_created` within 5 days · SMS only to `sms_consent` = true · sender: Sarah from The Precision Peptide Company

## 1. Pop-up
- **Step 1:** What are you here for? Tell us and get 15% off your first month
  - Weight loss → `weight_loss`
  - Performance → `performance`
  - Longevity → `longevity`
  - Not sure yet → `not_sure`
- **Step 2:** email, with the public-listing trust line
- **Step 3:** phone (optional) with the SMS consent line
- **Step 4:** "You're in." + WELCOME15 code + Get Started
- **Show:** desktop after 8 seconds or 40% scroll, mobile after 10 seconds. Never on intake or checkout pages
- **Why:** the answer picks Welcome #1's version and stays on the profile for campaigns

## 2. Welcome (5 emails + 2 SMS)
- **Trigger:** pop-up sign-up (plus X and Reddit leads)
- **Exit:** `order_created`
- **Email #1, immediately, one version per group:** hero "15% off your first month" + WELCOME15
  - Weight loss: Semaglutide and Tirzepatide, with first-month prices after 15%
  - Performance: Sermorelin and BPC-157, with first-month prices after 15%
  - Longevity: NAD+, Epitalon, MOTS-c and Semax, with first-month prices after 15%
  - Not sure yet: all three groups, and the clinician helps pick
- **SMS #1:** right after Email #1, with the code
- **Email #2, 4 hours later:** a note from Pratap on why the company listed publicly + P.S. code reminder
- **Email #3, 1 day later:** the questions people ask first, answered like a chat + WELCOME15 reminder
- **Email #4, 1 day later:** all nine protocols by group, each with its price after 15%
- **Email #5, 1 day later, non-starters only:** your 15% still takes, ends 14 days after sign-up
- **SMS #2:** right after Email #5, the code ends soon

## 3. Site abandonment (2 emails)
- **Trigger:** `page_viewed`, no protocol viewed, no checkout, no order
- **Exit:** views a protocol, starts checkout or orders · re-entry after 7 days
- **Email #1, 2 hours later:** comparing peptide companies? Here's what you can actually check
- **Email #2, 1 day later:** every price, before you fill in a form

## 4. Browse abandonment (3 emails + 1 SMS)
- **Trigger:** `product_viewed` on a protocol page
- **Exit:** `checkout_started` or `order_created` · re-entry after 7 days
- **Email #1, 2 hours later:** still looking? Here's who'd be on the other side of it
- **Email #2, 1 day later:** the difference you can check, plus the three steps
- **SMS #1:** right after Email #2
- **Email #3, 1 day later:** 15% off your first month with PROTOCOL15, 72 hours, and the clinician decides what fits

## 5. Abandoned checkout (4 emails + 2 SMS)
- **Trigger:** `checkout_started`
- **Exit:** `order_created` · re-entry after 1 day
- **Email #1, 30 minutes later:** your checkout is saved (review typically in 24 hours, no insurance, free shipping)
- **SMS #1:** right after Email #1
- **Email #2, 1 day later:** what happens after you submit (the next 24 hours as a timeline)
- **Email #3, 1 day later:** what shows up at your door (plain, discreet, from a 503A pharmacy)
- **SMS #2:** right after Email #3
- **Email #4, 1 day later:** 15% off your first month with PROTOCOL15, 72 hours ($199 → $169.15), plus "what stopped you?" choices

## 6. Post-purchase (4 emails + 1 SMS)
- **Trigger:** first `order_created` · once per person
- **Replaces:** Post Purchase Education (our best opens today, 18.2%)
- **Email #1, 5 minutes later:** a thank you from Pratap, and who to talk to from here
- **SMS #1:** right after Email #1
- **Email #2, 1 day later:** where your order is now (clinician, pharmacy, your door)
- **Email #3, 7 days after the order:** did everything arrive okay? Three quick questions from Pratap
- **Email #4, 11 days after the order:** keep this one. Who to ask for anything, plus the nine protocols
- **Rule:** every question about a prescription goes to the prescribing clinician through the account login. No use instructions in email. No discount here

## 7. Winback (2 emails + 1 SMS)
- **Trigger:** 90 days after the last order with no new order (adjust once we see reorder data)
- **Exit:** `order_created`
- **Email #1:** still here, still public (ticker of CSE: BPC and OTCQB: PNGAF, all nine protocols)
- **SMS #1:** right after Email #1
- **Email #2, 5 days later:** 15% off your next month with COMEBACK15, 7 days, three steps back
- **Rule:** never "running low", "next round" or anything that implies someone needs more

## Live flows: what happens to each
- **Site sign-up Welcome** (stopped): archive, the new Welcome replaces it
- **Site sign-up Nurture (60 days)** (2,028 sent, 4.6% open): pause new entries once Welcome is live
- **Welcome, X Leads** (0 sent): broken trigger. Fold X and Reddit leads into the new Welcome
- **OTC Welcome (ads)** (223 sent, 0.9% open): retire. There's no retail line any more
- **Amino active / Amino list Nurture:** hold until the client tells us what "Amino" is
- **Post Purchase Education** (137 sent, 18.2% open): replace with the new Post-purchase
- **Untitled Automation 1:** archive

_Source: Customer.io audit, Oct 25 to Nov 24, 2026_

## Events we need from their platform
- **Have:** `order_created`
- **Need:** `page_viewed` (site) · `product_viewed` with name and URL (browse) · `checkout_started` with checkout URL (checkout) · `popup_answer` and `sms_consent` saved on the profile (pop-up)

## Build order
1. Sender domain and authentication (SPF, DKIM, DMARC), one sender
2. Codes created on the site: WELCOME15, PROTOCOL15, COMEBACK15
3. Pop-up + Welcome
4. Abandoned checkout, once `checkout_started` exists
5. Post-purchase
6. Browse, then site abandonment
7. Winback

## What we still need from the client
- Approval on every flow (review links in the setup sheet)
- OK on 15% off the first month of prescription protocols, and the three codes created on their site
- Pratap's OK to sign Welcome #2 and Post-purchase #1 and #3
- Confirmation that customers reach their clinician through the account login
- The form tool for the pop-up
