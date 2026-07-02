# CollectCue Revenue Readiness

Date: 2026-07-01

## Product

CollectCue helps freelancers and small businesses collect overdue invoices by turning invoice details into an actionable follow-up workflow.

Current workflow depth:

- Reminder emails with send-ready draft links for before-due, due-today, 7-day, 14-day, and final-notice stages.
- One-click full reminder sequence copy for CRM, Gmail, and invoice-tool workflows.
- Copy-ready call script and payment-plan offer for phone and negotiation workflows.
- Shareable plan links for teammate handoff, client-account review, and returning to a generated invoice plan without account setup.
- Client-facing payment status page HTML export for sending invoice amount, due date, status, next action, and payment link in a cleaner client view.
- Client payment request HTML export for sending a cleaner payable page with open totals, invoice-level next actions, payment promises, and blockers.
- Collection packet export with invoice details, reminders, call script, payment-plan offer, and next action.
- Call script and payment-plan offer.
- Bulk invoice CSV import for a faster portfolio setup workflow.
- Sample CSV download for first-run onboarding.
- Accounting import guide export that explains required fields, accepted headers, source-specific QuickBooks/Stripe/FreshBooks/Xero/Wave notes, and example rows.
- Import readiness report export that diagnoses pasted accounting CSV rows before import, including ready/skipped counts and missing-field fixes.
- One-click demo portfolio for showing final-notice, missed-promise, open-dispute, and current-invoice value without user data entry.
- Workspace backup/restore JSON for preserving and moving local queue data while production database credentials are not configured.
- Prioritized local collection queue for repeat use in the same browser.
- Portfolio-level open total, overdue total, critical count, and next follow-up date.
- Inline risk labels and next-action guidance for each queued invoice.
- Daily collection actions panel for due follow-ups, with copy and `.txt` export actions for a repeatable morning collection workflow.
- Daily mail-merge CSV export for Gmail, CRM, and accounting-tool follow-up workflows.
- CRM task CSV export for importing collection work into HubSpot, Pipedrive, spreadsheets, or an assistant task queue.
- 30-day collections roadmap CSV export for assigning dated email, phone, promise-check, and blocker-resolution work.
- Prioritized collections call-list CSV for owner, assistant, and bookkeeper phone workflows.
- A/R health score that turns the queue into a management signal with due follow-up, missed promise, and critical invoice recommendations.
- Owner-ready A/R health brief export for recurring owner, bookkeeper, or agency operations reviews.
- Owner dashboard HTML export for a polished executive A/R review with health, cash, risk, actions, and forecast tables.
- Weekly collections review packet export for owner closeout, next-week operating decisions, and renewal justification.
- Owner/bookkeeper handoff bundle export for sending one combined operating artifact to an owner, bookkeeper, VA, or collections helper.
- Owner weekly report export that combines executive summary, expected cash, blocked cash, due actions, high-risk clients, and payment activation status.
- Escalation memo export that sorts open invoices into blocked-dispute, broken-promise, final-notice, phone-call, payment-plan, and scheduled lanes for owner review.
- Compliance review export that checks final-notice candidates, dispute holds, missed promises, missing payer data, safe wording, and non-legal-advice boundaries before escalation language is sent.
- Final notice demand letter export for serious overdue invoices with response deadline, invoice list, pause-work/escalation language, sender checklist, and non-legal-advice disclaimer.
- Collections policy export that turns portfolio risk into payment terms, follow-up cadence, and escalation rules for prevention.
- Client risk register export that ranks customers by overdue exposure, open disputes, missed promises, and next action.
- Client statement HTML export for sending professional account statements to customers with open invoices.
- A/R aging report CSV export for accounting review and owner collections meetings.
- A/R KPI scorecard export for owner reviews and weekly collections meetings.
- Assistant handoff SOP export for delegating daily collections to a helper, bookkeeper, or operations teammate.
- Payment plan schedule CSV export for negotiating overdue accounts without building spreadsheets manually.
- Cash forecast workflow that shows expected this-month cash, blocked cash, forecast row count, confidence level, expected date, and CSV export.
- Dispute blocker tracker for invoice issues that prevent payment, including owner assignment, next step, ledger export, and A/R health impact.
- Settlement offer worksheet for converting payment friction into a written deposit and installment proposal.
- Late-fee estimate export for contract-term planning, using a configurable monthly-rate model and a clear non-legal-advice disclaimer.
- Client account summaries for open invoice exposure by client, with client-level CSV export.
- Payment promise tracker for promised pay dates, promise notes, queue display, clear action, copy, and `.txt` ledger export.
- Aging buckets, paid/reopen controls, CSV export, queue-level CSV export, single-invoice ICS calendar export, and queue-level ICS calendar export.
- Recovery value snapshot showing cash at risk, overdue exposure, estimated admin time saved, and a $15/month break-even message.
- Recovery value report export for owner reviews, sales calls, and paid-beta follow-up.
- ROI proposal export for sending a buyer-facing subscription justification with payback math.
- Buyer evaluation brief export for a 10-minute trial checklist, proof artifact list, current portfolio signal, subscription case, and go/no-go upgrade decision.
- First 15-minute action plan export for turning the current queue into immediate top-account actions, first send batch, owner proof packet steps, and subscription decision guidance.
- Collections playbook export for turning the current queue into a repeatable owner, assistant, or bookkeeper SOP.
- Pricing panel explains best-fit usage, one-follow-up break-even, CSV setup, and paid workflow value.
- Readiness status panel clearly separates live workflow value from Stripe/database activation state.
- Billing activation checklist export explains the fastest Stripe Payment Link path, the full Stripe Checkout path, and the exact missing-env blocker.
- Payment activation packet export gives a copy-ready Stripe Payment Link env block, full Stripe Checkout env block, verification commands, expected success signal, Netlify note, buyer-facing fallback copy, and go-live checklist.
- Database activation packet export gives a copy-ready Supabase env block, migration path, activation steps, static deploy caveat, safety notes, and expected success signal.
- Checkout fallback moves payment attempts into paid-beta lead capture when Stripe or a payment link is not configured.
- Qualified paid-beta lead capture, CSV export, and follow-up packet export for purchase intent before live billing is activated.
- Lead sales kit export packages paid-beta leads into close criteria, reply email, call agenda, objection handling, and the payment activation ask.
- Manual paid-pilot invoice packet export gives a first-month invoice line item, buyer email copy, payment collection checklist, qualified lead queue, and clear no-live-checkout disclaimers for collecting revenue manually while Stripe is blocked.
- Buyer trust and pilot terms packet export gives buyer-facing first-month terms, cancellation/refund guidance, payment-safety language, data-handling notes, support boundaries, and live-checkout verification requirements.
- Buyer trust and discovery metadata includes canonical URL, OpenGraph/Twitter tags, SoftwareApplication JSON-LD with the $15 offer, installable manifest, and SVG icon.
- Stripe Checkout and webhook readiness for subscription lifecycle tracking after credentials are configured.

Backend readiness:

- `POST /api/plan` validates invoice input, generates the plan, and stores invoice records.
- `POST /api/import` parses common invoice CSV exports and stores imported invoice records.
- `GET /api/invoices` lists stored invoice records.
- `PATCH /api/invoices` updates invoice status for paid/reopen workflows.
- `GET /api/status` reports payment configuration, database mode, and invoice totals.
- `GET /api/leads` and `POST /api/leads` capture purchase-intent leads in the full app.
- `POST /api/stripe/webhook` verifies Stripe signatures and records Checkout/subscription status events.
- File-backed storage is configurable with `COLLECTCUE_DATA_PATH` for local/test environments.
- Optional Supabase REST storage activates when `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are set.
- Supabase migration includes invoices, subscriptions, and purchase-intent leads for production database setup.
- Static public deploy stores purchase-intent leads locally, including collection-pain qualification, exports them as CSV, and submits the `paid-beta` form to Netlify Forms when available. Netlify Forms is enabled and public POST returns 200, but the connector's direct submission list returned empty during verification, so dashboard confirmation is still required before treating it as fully captured lead storage.
- Public static deploy has CSP, frame, MIME-sniffing, referrer, and permissions security headers.

## Pricing

- Free trial: generate plans manually.
- Pro: $15/month for saved invoices, recurring reminders, exports, and team workflow.

## Payment Status

Current machine status: no Stripe env vars or payment link were present at project creation.

Expected final status without credentials:

```text
PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV
```

Machine-check command:

```powershell
npm run check:env
node scripts/check-env.mjs --require-live-payments
```

## Verification

- `npm audit --audit-level=moderate`: 0 vulnerabilities.
- `npm run test`: 65 tests passed.
- `npm run lint`: passed.
- `npm run build`: passed.
- `npm run test:e2e`: 42 browser tests passed on desktop and mobile.
- `npm run check:env`: reports `paymentMode: not_configured` and `canAcceptLivePayments: false` on the current machine.
- `npm run check:env`: also reports `revenueStatus: blocked_missing_user_owned_stripe_env`, `recommendedFastestActivation`, and `nextRequired` activation fields.
- `node scripts/check-env.mjs --require-live-payments`: exits with `PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV` until Stripe credentials or a payment link are present.
- Public URL: `https://collectcue.netlify.app`
- Public smoke: `COLLECTCUE_LIVE_TRUST_PACKET_SMOKE=PASS filename=collectcue-buyer-trust-pilot-terms.txt mobile_overflow=false checkout_gate=true`.
- Consolidated public smoke: `COLLECTCUE_CONSOLIDATED_PUBLIC_SMOKE=PASS`.
- Latest Netlify deploy: `6a45e33b6229f6b2973803bb`.

## Sources Checked

- QuickBooks 2025 late payments report: https://quickbooks.intuit.com/r/small-business-data/small-business-late-payments-report-2025/
- Stripe subscriptions overview: https://docs.stripe.com/billing/subscriptions/overview
- Stripe Checkout subscription quickstart: https://docs.stripe.com/billing/quickstart
- Netlify deploy overview: https://docs.netlify.com/deploy/deploy-overview/
