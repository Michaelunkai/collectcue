# Deployment Notes

## Current Public URL

https://collectcue.netlify.app

## Current Deploy

- Netlify site ID: `7aef54c7-bfd4-4b6e-abea-f06ac4f63892`
- Latest deploy ID: `6a45e33b6229f6b2973803bb`
- Public smoke: `COLLECTCUE_LIVE_TRUST_PACKET_SMOKE=PASS filename=collectcue-buyer-trust-pilot-terms.txt mobile_overflow=false checkout_gate=true`
- Consolidated public smoke: `COLLECTCUE_CONSOLIDATED_PUBLIC_SMOKE=PASS`
- Visual sanity: `COLLECTCUE_LIVE_VISUAL_SANITY=PASS` for desktop and mobile screenshots with no horizontal overflow.
- Public pages verified:
  - `https://collectcue.netlify.app`
  - `https://collectcue.netlify.app/privacy.html`
  - `https://collectcue.netlify.app/terms.html`
  - `https://collectcue.netlify.app/robots.txt`
  - `https://collectcue.netlify.app/sitemap.xml`

## Latest Public Workflow

- Invoice reminder sequence generator.
- Send-ready `mailto:` draft links for each generated reminder.
- One-click full reminder sequence copy for Gmail, CRM, and invoice-tool workflows.
- Copy-ready call script and payment-plan offer.
- Shareable plan links that hydrate invoice fields from URL parameters.
- Client-facing payment status page HTML export with invoice amount, due date, status, next action, and payment link when available.
- Client payment request HTML export with open totals, overdue totals, invoice-level payment links, payment promises, blockers, and next actions.
- Collection packet `.txt` export for assistant, bookkeeper, and CRM handoff.
- Bulk invoice CSV import for spreadsheet, QuickBooks-style, and Stripe-style exports.
- Sample invoice CSV download for faster first-run onboarding.
- Accounting import guide export with accepted QuickBooks, Stripe, FreshBooks, Xero, Wave, and spreadsheet header mappings.
- Import readiness report export with ready/skipped row counts, row-level missing-field fixes, and importer-created-record preview.
- One-click demo portfolio that populates final notice, missed promise, open dispute, and current invoice states for first-run product evaluation.
- Workspace backup/restore JSON export for preserving local queue data while production database credentials are not configured.
- Prioritized local collection queue with portfolio totals, risk labels, paid/reopen controls, and next-action guidance.
- Aging buckets and priority ordering for urgent follow-up.
- Daily collection actions panel that identifies due follow-ups from the tracked queue and turns them into a copyable/exportable work packet.
- Daily mail-merge CSV export for sending due follow-ups from Gmail, CRM, or accounting-tool bulk workflows.
- CRM task CSV export for importing collection work into HubSpot, Pipedrive, spreadsheets, or assistant task queues.
- 30-day collections roadmap CSV export with dated email, phone, promise-check, and blocker-resolution actions.
- Prioritized collections call-list CSV for owner or assistant phone workflows, including priority, client contact, amount, risk, next action, and call script.
- A/R health score panel with due follow-up count, missed promise count, critical invoice count, and recommendations.
- Owner-ready A/R health brief export with score, portfolio summary, recommended actions, due follow-ups, highest-risk clients, and missed promises.
- Owner dashboard HTML export with health score, open cash, overdue cash, expected cash, due actions, highest-risk clients, and cash forecast.
- Weekly collections review packet export with owner summary, next-week operating plan, priority owner decisions, top client accounts, closeout checklist, and $15/month renewal justification.
- Owner/bookkeeper handoff bundle export that combines executive snapshot, immediate next steps, daily work queue, call-list preview, cash forecast preview, compliance checkpoints, assistant handoff summary, and subscription value note.
- A/R KPI scorecard panel and text export with DSO proxy, overdue ratio, blocked cash, promised cash, and owner action.
- Assistant handoff SOP panel and text export with due actions, priority calls, blockers, payment promises, and a reusable morning checklist.
- Owner weekly report export with executive summary, expected cash, blocked cash, forecast rows, due actions, highest-risk clients, and payment activation status.
- Escalation memo panel and export that sorts open invoices into blocked-dispute, broken-promise, final-notice, phone-call, payment-plan, and scheduled lanes.
- Final notice demand letter export for serious overdue invoices with deadline, invoice list, pause-work/escalation language, sender checklist, and non-legal-advice disclaimer.
- Collections policy panel and export that turns current A/R risk into reusable payment terms, follow-up cadence, and escalation rules.
- Compliance review panel and export that flags final-notice candidates, dispute holds, missed promises, missing payer data, send-before checks, safe wording, and non-legal-advice boundaries.
- Client risk register panel and CSV export that ranks accounts by aging, open disputes, missed promises, overdue exposure, and next action.
- Client statement HTML export for sending a professional account statement across open invoices.
- A/R aging report panel and CSV export with current, 1-30, 31-60, 61-90, and 90+ buckets.
- Payment plan schedule panel and CSV export with deposit ask, installment dates, and owner recommendation per overdue invoice.
- Cash forecast panel that separates promised cash, scheduled invoices, follow-up-dependent invoices, and blocked dispute cash.
- Dispute blocker tracker with reason, owner, next resolution step, queue display, health score penalty, A/R brief inclusion, and ledger export.
- Settlement offer worksheet with upfront deposit, remaining balance, installment schedule, written offer copy, and export.
- Late-fee estimate panel and export using a conservative 1.5% monthly planning rate plus a contract/legal disclaimer.
- Client account summary panel that groups open invoices by client, shows overdue exposure, and exports client-level CSV.
- Payment promise tracker that records promised pay date and note against a queued invoice.
- CSV export for invoice follow-up tracking.
- Queue-level CSV export.
- Client summary CSV export.
- Daily action `.txt` export for a focused morning collection workflow.
- Workspace snapshot JSON export and restore smoke with queue hydration and desktop/mobile overflow proof.
- Accounting import guide export with required fields, accepted header names, source notes, example rows, and desktop/mobile overflow smoke.
- Import readiness report export with malformed-row diagnosis and desktop/mobile overflow smoke.
- Demo portfolio loader smoke with populated A/R health, escalation, forecast, and queue rows.
- Daily mail-merge CSV export with client email, invoice number, subject, body, and next action.
- CRM task CSV export with task title, account, contact email, invoice, due date, priority, CRM stage, task type, owner note, and email copy.
- 30-day collections roadmap CSV export with scheduled date, channel, account, invoice, risk, action, owner note, and desktop/mobile overflow smoke.
- Collections call-list CSV export with priority ordering, call script, and desktop/mobile overflow smoke.
- A/R health score panel, recommendations, and desktop/mobile overflow smoke.
- A/R brief export download with required report sections and desktop/mobile overflow smoke.
- Owner dashboard HTML export with executive metrics, due actions, risk table, forecast table, and desktop/mobile overflow smoke.
- Owner weekly report export with executive summary, cash forecast, payment activation status, and desktop/mobile overflow smoke.
- Weekly collections review packet export with next-week actions, priority decisions, renewal/value note, and desktop/mobile overflow smoke.
- Owner/bookkeeper handoff bundle export with operating queue, compliance summary, cash forecast, companion export list, and desktop/mobile overflow smoke.
- Escalation memo export with lane counts, top escalation actions, and desktop/mobile overflow smoke.
- Final notice demand letter export with overdue invoice selection, response deadline, sender checklist, disclaimer, and desktop/mobile overflow smoke.
- Collections policy export with payment terms, follow-up cadence, escalation rules, disclaimer, and desktop/mobile overflow smoke.
- Compliance review export with final-notice review, dispute hold list, promise follow-up review, safe wording, disclaimer, and desktop/mobile overflow smoke.
- Client risk register CSV export with at-risk clients, blocker counts, next actions, and desktop/mobile overflow smoke.
- Cash forecast CSV export with expected date, amount, currency, confidence, and reason, plus desktop/mobile overflow smoke.
- Client payment status HTML export with required invoice content and desktop/mobile overflow smoke.
- Client payment request HTML export with open invoice summary, pay links, promises, blockers, and desktop/mobile overflow smoke.
- Client statement HTML export with open invoice table, due status, account totals, and desktop/mobile overflow smoke.
- A/R aging report CSV export with invoice-level buckets, totals, and desktop/mobile overflow smoke.
- A/R KPI scorecard text export with DSO proxy, overdue ratio, blocked cash, promised cash, owner action, and desktop/mobile overflow smoke.
- Assistant handoff SOP text export with morning checklist, due follow-ups, priority calls, blockers, promises, and desktop/mobile overflow smoke.
- Payment plan schedule CSV export with deposit, three installments, due dates, recommendations, and desktop/mobile overflow smoke.
- Dispute ledger export plus A/R brief dispute section and desktop/mobile overflow smoke.
- Settlement offer export with required offer terms and desktop/mobile overflow smoke.
- Late-fee estimate export with fee, total, disclaimer, and desktop/mobile overflow smoke.
- Payment promise ledger `.txt` export for bookkeeper, owner, or assistant handoff.
- ICS calendar export for single-invoice reminder dates.
- Queue-level ICS calendar export for every tracked invoice reminder date.
- Recovery value snapshot that shows cash at risk, overdue exposure, estimated admin time saved, and $15/month break-even framing.
- Recovery value report export with plan price, cash at risk, time saved, break-even capture, and desktop/mobile overflow smoke.
- ROI proposal text export with subscription case, payback math, break-even capture, upgrade recommendation, and desktop/mobile overflow smoke.
- Buyer evaluation brief export with 10-minute trial checklist, current portfolio signal, $15/month subscription case, proof artifacts, highest-priority accounts, and go/no-go upgrade decision.
- First 15-minute action plan export with top accounts, immediate send batch, owner proof packet steps, and subscription decision guidance.
- Collections playbook text export with operating cadence, today snapshot, escalation rules, highest-priority accounts, subscription value, and desktop/mobile overflow smoke.
- Pricing panel with best-fit, break-even, setup, and paid-feature value points.
- Readiness status panel that reports billing, webhook, and database activation state without claiming unconfigured payments are live.
- Billing activation checklist export with the fastest Stripe Payment Link path and full Stripe Checkout path.
- Payment activation packet export with copy-ready Payment Link env block, full Stripe Checkout env block, verification commands, expected ready signal, Netlify deployment note, buyer-facing fallback copy, and go-live checklist.
- Database activation packet export with Supabase env block, migration path, setup steps, static deploy caveat, and expected ready signal.
- Billing checklist live export smoke with required Stripe env fields and desktop/mobile overflow smoke.
- Checkout fallback that routes unavailable live-payment attempts to the paid-beta lead form and focuses the work-email input.
- Qualified paid-beta lead capture with business type, invoice volume, collection-pain field, Netlify Forms submission, API/local CSV export in the full app, and local CSV export fallback in the static public deploy.
- Paid-beta follow-up packet export with priority, sales email copy, and call notes for contacting purchase-intent leads while checkout is not active.
- Lead sales kit export with close criteria, reply email, call agenda, objection handling, and payment activation ask for converting saved paid-beta leads.
- Manual paid-pilot invoice packet export with first-month invoice line item, buyer email copy, payment collection checklist, qualified lead queue, and no-live-checkout disclaimers.
- Buyer trust and pilot terms packet export with first-month terms, cancellation/refund guidance, payment-safety copy, data-handling notes, support boundaries, and live-checkout activation requirements.
- Netlify Forms is enabled and the `paid-beta` form is registered with honeypot protection and fields for `email`, `business_type`, `invoice_volume`, and `collection_pain`. Public POST returns 200 and `last_submission_at` updates; the connector's direct submission list returned empty during verification, so treat form delivery as partially verified until the Netlify dashboard shows the captured row.
- Stripe activation gate that refuses to claim live billing until credentials or a payment link are configured.
- Stripe webhook route in the full app for Checkout completion and subscription status changes once `STRIPE_WEBHOOK_SECRET` is configured.
- Static `robots.txt`, `sitemap.xml`, canonical URL, OpenGraph/Twitter tags, SoftwareApplication JSON-LD, installable manifest, and SVG icon for public discovery and buyer trust.
- Privacy page discloses invoice workflow data, payment promise dates and notes, and paid-beta lead fields, including collection-pain text.

## Security Headers

Latest live header proof:

- `Content-Security-Policy`: deployed for the static public app.
- `X-Content-Type-Options`: `nosniff`.
- `X-Frame-Options`: `DENY`.
- `Referrer-Policy`: `strict-origin-when-cross-origin`.
- `Permissions-Policy`: camera, microphone, and geolocation disabled.

The full Next.js config applies matching production headers and allows the extra eval/websocket behavior only in local development so Playwright can verify hydrated app behavior.

## Architecture Reality

The full Next.js app includes API routes, Stripe Checkout/webhook routes, and file-backed local storage. The available Netlify connector deploys static folders reliably, so the live public site currently serves `static-deploy/index.html`. The public artifact preserves the main workflow, CSV import, local queue, exports, lead capture, and payment activation gate.

For a production backend deployment, connect this repo to Netlify/Vercel Git build or install an authenticated CLI build path with serverless function support.
