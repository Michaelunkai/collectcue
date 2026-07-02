# CollectCue Launch Playbook

Date: 2026-07-01

## Offer

CollectCue turns overdue invoices into a send-ready follow-up workflow: reminder email drafts, call script, payment-plan offer, queue import/export, calendar reminders, and a $15/month recovery-value frame.

## First Buyer Profiles

- Freelancers and consultants with 5-30 invoices per month.
- Small agencies with recurring retainers and late client payments.
- Bookkeepers who follow up for several small clients.
- Contractors and service businesses that invoice after job completion.

## Manual Outreach Script

Subject: Faster follow-up on overdue invoices

Hi {{name}},

I built CollectCue for small businesses that lose time chasing overdue invoices. You paste or import invoice rows, and it creates send-ready reminder drafts, a call script, a payment-plan offer, queue exports, and calendar follow-ups.

The paid plan is $15/month. If one missed follow-up gets recovered, the tool pays for itself.

Would you try it on one overdue invoice this week?

{{public_url}}

## Launch Checklist

- Add `STRIPE_PAYMENT_LINK_URL` for fastest live billing, or configure full Stripe Checkout plus `STRIPE_WEBHOOK_SECRET`.
- Set `NEXT_PUBLIC_APP_URL=https://collectcue.netlify.app`.
- Domain check on 2026-07-01: `collectcue.com` was unavailable; `collectcue.app` was available for $9.99/year and `collectcue.io` was available for $37.99/year through Vercel.
- Post the tool in freelancer, agency, bookkeeping, and small-business communities where self-promotion is allowed.
- Send 30 manual emails to local agencies, bookkeepers, consultants, and contractors.
- Track every interested buyer in the paid-beta lead form until live checkout is configured.
- Re-run `npm run check:env` and `node scripts/check-env.mjs --require-live-payments` before claiming live payments.
