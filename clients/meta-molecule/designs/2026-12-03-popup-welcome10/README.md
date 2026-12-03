# Welcome Pop-up — Pick 3 Cards (up to 15% off, ConvertFlow)
Review link: fluid-email-marketing-agent-production.up.railway.app/r/61eNDPqjJs5rxeT3bFTluVib

Status: draft · needs approval (SMS consent wording) · goes live once built in ConvertFlow and the Customer.io Welcome automation is started
Build sheet: strategy/popup-convertflow-build-sheet.md
Slices: designs/2026-12-03-popup-slices (asset sheet; not publishable as a review link, the email QC rejects it)

Prize: every visitor wins 10% off first order (WELCOME10, Gloria 2026-12-03); the other two flipped cards say "So close". Welcome #1 already sends WELCOME10.

Layout: blurred dark lab-rack stage → step-1 modal (logo chip, Bebas "Pick 3 cards. Win up to 15% off", 3×2 grid of notched lot-ticket cards with 2 picked + 1 mid-flip, mint button) → step 2 reveal (3 flipped cards, glowing 15% winner, email field, "What do you want to order?" chips, Send My 15% Code) → steps 3 (SMS) and 4 (check your inbox, envelope with 15% seal, Open My Inbox) side by side → logo + research-use footer
Style: dark ink game look, mint glow borders, Bebas Neue display caps, IBM Plex Mono lot labels, teal→blue gradient ticket cards

QC: passed

Notes:
- Step 4 no longer shows the code; it sends them to their inbox. "Open My Inbox" should link to the provider of the email they entered (Gmail / Outlook / Yahoo), else close the pop-up.
- Interest chips save `popup_interest` ("Single-compound vials" / "Blends & bundles" / "Lab or bulk supply"); step 2 sends `newsletter_signup` plus `popup_prize` to Customer.io.
- Step 3 is held until SMS is set up.

| Version | Date | Change |
|---|---|---|
| v1 | 2026-12-03 | Classic 4-step, WELCOME10 shown on the last step |
| v2 | 2026-12-03 | Gloria: gamified (pick 3 cards, up to 15%), bolder, last step → check your inbox |
| v4 | 2026-12-03 | Gloria: winner is always 10% (WELCOME10); other cards "So close" |
