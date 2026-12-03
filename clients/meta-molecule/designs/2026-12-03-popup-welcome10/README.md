# Welcome Pop-up — WELCOME10 (4 steps, ConvertFlow)
Review link: fluid-email-marketing-agent-production.up.railway.app/r/61eNDPqjJs5rxeT3bFTluVib

Status: draft · needs approval (offer WELCOME10 + SMS consent wording) · goes live once built in ConvertFlow and the Customer.io Welcome automation is started
Copy: strategy/flow-strategy.md "Opt-in" · Build sheet: strategy/popup-convertflow-build-sheet.md

Layout: logo-gradient stage with step-1 modal (bench photo band + logo chip → gradient "10% off" headline → question with 3 stacked answer buttons → No thanks) → steps 2 and 3 side by side as white cards with progress bars → step 4 confirmation card (check, WELCOME10 dashed code, button, research-use line) → mobile bottom-sheet preview → logo footer
Style: logo teal→blue gradient stage, white rounded modals with deep shadows, Space Grotesk headlines, IBM Plex Mono code and labels, ink and mint buttons

QC: passed

Notes: question changed (QC) from "What are you ordering for?" to "What do you want to order?" (also in flow strategy + build sheet). Answer buttons save `popup_interest`; step 2 sends `newsletter_signup` to Customer.io. Step 3 is held until SMS is set up.
