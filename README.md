# CollectCue

CollectCue is an invoice follow-up workspace for freelancers, agencies, and small businesses. It creates a complete collection plan from overdue invoices: reminder emails with send-ready email draft links, one-click full sequence copy, shareable plan links, collection packet export, client-facing payment status page export, client payment request page export, client statement HTML export, owner dashboard HTML export, weekly collections review packet export, owner/bookkeeper handoff bundle export, compliance review export, final notice demand letter export, CRM task CSV export, accounting import guide export, import readiness report export, A/R aging report CSV export, A/R KPI scorecard export, assistant handoff SOP export, payment plan schedule CSV export, 30-day collections roadmap CSV export, first 15-minute action plan export, prioritized collections call-list CSV, copy-ready call script, copy-ready payment-plan offer, settlement offer worksheet, late-fee estimate export, risk label, next action, A/R health score, owner-ready A/R health brief export, owner weekly report export, escalation memo export, collections policy export, client risk register export, cash forecast export, recovery value report export, ROI proposal export, buyer evaluation brief export, collections playbook export, workspace backup/restore, one-click demo portfolio, dispute blocker tracker, daily collection actions, daily mail-merge CSV, client account summaries, payment promise tracking, sample CSV onboarding, bulk CSV import, prioritized local collection queue, aging buckets, paid/reopen controls, invoice and queue CSV exports, client summary export, daily action export, payment promise ledger export, dispute ledger export, settlement offer export, invoice and queue ICS calendar exports, qualified paid-beta lead capture with CSV export, follow-up packet export, lead sales kit export, manual paid-pilot invoice packet export, buyer trust and pilot terms packet export, buyer trust metadata, installable web manifest, readiness status, billing activation checklist export, payment activation packet export, database activation packet export, Stripe Checkout/webhook readiness, and a recovery value snapshot that frames the $15/month plan.

Public deployment: https://collectcue.netlify.app

## Why This Product

Late payments are a recurring cash-flow problem for small businesses. Current research from Intuit/QuickBooks reported that businesses with more overdue invoices have more cash-flow issues, and Stripe Billing/Checkout remains a practical subscription path for charging a small monthly SaaS fee.

## Run

```powershell
npm install
npm run dev
```

## Verify

```powershell
npm audit --audit-level=moderate
npm run test
npm run lint
npm run build
npm run test:e2e
npm run check:env
```

`npm run build` preloads `scripts/node-readlink-eisdir-shim.cjs` because this Windows `F:` drive can return `EISDIR` instead of `EINVAL` when Node checks whether normal files are symlinks. The shim normalizes that filesystem quirk before invoking Next.js.

## Payment Activation

Set either:

```dotenv
STRIPE_SECRET_KEY=
STRIPE_PRICE_ID_MONTHLY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_APP_URL=
```

Or:

```dotenv
STRIPE_PAYMENT_LINK_URL=
NEXT_PUBLIC_APP_URL=
```

Until that exists, the app shows a clear payment activation gate and does not claim live payments work.

To require a live-payment-ready environment in deployment checks:

```powershell
node scripts/check-env.mjs --require-live-payments
```

## Launch Assets

Manual outreach and first-customer steps are in `docs/launch-playbook.md`.

## Database Activation

By default, the full app uses local file-backed storage. Set `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to use the Supabase REST storage adapter for invoices, paid-beta leads, and subscription state. The schema is in `supabase/migrations/001_init.sql`.

## Backend Routes

- `POST /api/plan`
- `POST /api/import`
- `GET /api/invoices`
- `PATCH /api/invoices`
- `GET /api/status`
- `GET /api/leads`
- `POST /api/leads`
- `POST /api/stripe/webhook`
