# Meta Molecule Pop-up: ConvertFlow Build Sheet

Status: draft · needs approval (WELCOME10 offer + SMS consent wording)

Fluid can't log into ConvertFlow, so this is the exact setup to click in. Copy is the approved flow-strategy opt-in, unchanged.

## Campaign setup

- **Type:** Modal pop-up, 4 steps (multi-step funnel)
- **Name:** Meta Molecule | Welcome Pop-up | WELCOME10
- **Show on:** every page except /cart, /checkout, /my-account, /coas
- **Show after:** the researcher verification gate is passed (target visitors who have the gate cookie, or trigger on the gate's "Enter" click)
- **Timing:**
  - Desktop: after 8 seconds or exit intent, whichever is first
  - Mobile: after 10 seconds or 40% scroll
- **Don't show to:**
  - Existing subscribers / customers (ConvertFlow "known contacts" exclusion)
  - Anyone who closed it in the last 7 days
- **Mobile:** full-width bottom sheet, same steps

## Design

- **Colors and fonts:** from the brand book only
- **Logo:** on white, top of step 1
- **Image (step 1, left on desktop / top on mobile):** real vials on a clean lab bench beside a printed COA with the lot number visible. Product photos only, no people
- **Button:** Title Case, brand button style
- **Close:** visible X on every step, plus "No thanks" text link on step 1

## Step 1: Teaser + question

- **Headline:** Want 10% off your first research order?
- **Question:** What are you ordering for?
- **Buttons (each one moves to step 2):**
  1. Single-compound vials
  2. Blends & bundles
  3. Lab or bulk supply
- **Saves to field:** `popup_interest` = the exact button text above

## Step 2: Email

- **Headline:** Where should we send it?
- **Sub:** 10% off your first order, plus a heads-up when new lots land and their COAs are published.
- **Field:** Email (required)
- **Button:** Continue

## Step 3: SMS

- **Headline:** Want shipping and new-lot alerts by text?
- **Sub:** A few texts a month: same-day shipping cutoffs and new COAs. For research use only.
- **Field:** Phone (US, optional)
- **Button:** Yes, Text Me
- **Secondary link:** No thanks, email is fine (skips to step 4)
- **Consent (under the button, 11px+):** By submitting you agree to receive recurring automated marketing texts. Consent is not a condition of purchase. Msg & data rates may apply. Reply STOP to cancel.
- Hold this step until SMS is set up in Customer.io; until then go step 2 → step 4.

## Step 4: Confirmation

- **Headline:** You're in.
- **Sub:** Your code is WELCOME10 for 10% off your first order. It's in your inbox now. Products are for research use only, not for human or veterinary use or consumption.
- **Code chip:** WELCOME10 (click to copy)
- **Button:** Explore Research Catalog → https://metamolecule.com/shop/

## Customer.io connection (this is what starts the Welcome flow)

The Welcome automation is already built in Customer.io and triggers on the `newsletter_signup` event, then splits on `popup_interest`.

- **Integration:** ConvertFlow → Customer.io (native integration, or a webhook / Zapier if not available on their plan)
- **On step 2 submit:**
  - Identify the person by email
  - Set attribute `popup_interest` (exact values: "Single-compound vials", "Blends & bundles", "Lab or bulk supply")
  - Send event `newsletter_signup`
- **On step 3 submit:** set attribute `phone` and `sms_consent` = true (with timestamp)
- **Test before going live:** submit once with each of the 3 answers and check the right Welcome #1 version goes to the right one

## Before it goes live

- WELCOME10 (10% off, first order, single use) created in WooCommerce
- Client approves the offer and the SMS consent wording
- Customer.io Welcome automation published and started
