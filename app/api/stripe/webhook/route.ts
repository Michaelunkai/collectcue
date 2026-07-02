import { NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { stripeClient } from '@/src/lib/stripe';
import { upsertSubscription } from '@/src/lib/storage';

export async function POST(request: Request) {
  const stripe = stripeClient();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get('stripe-signature');

  if (!stripe || !secret || !signature) {
    return NextResponse.json({ error: 'Stripe webhook is not configured.' }, { status: 503 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, secret);
  } catch {
    return NextResponse.json({ error: 'Invalid Stripe webhook signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    await recordCheckoutSession(event.data.object as Stripe.Checkout.Session);
  }

  if (
    event.type === 'customer.subscription.created' ||
    event.type === 'customer.subscription.updated' ||
    event.type === 'customer.subscription.deleted'
  ) {
    await recordSubscription(event.data.object as Stripe.Subscription);
  }

  return NextResponse.json({ received: true });
}

async function recordCheckoutSession(session: Stripe.Checkout.Session) {
  const customerId = stripeId(session.customer);
  const subscriptionId = stripeId(session.subscription);
  if (!customerId || !subscriptionId) return;

  await upsertSubscription({
    customerId,
    subscriptionId,
    status: session.payment_status || 'complete',
    currentPeriodEnd: '',
    updatedAt: new Date().toISOString()
  });
}

async function recordSubscription(subscription: Stripe.Subscription) {
  const customerId = stripeId(subscription.customer);
  if (!customerId) return;
  const currentPeriodEnd = readUnixTimestamp(subscription, 'current_period_end');

  await upsertSubscription({
    customerId,
    subscriptionId: subscription.id,
    status: subscription.status,
    currentPeriodEnd: currentPeriodEnd ? new Date(currentPeriodEnd * 1000).toISOString() : '',
    updatedAt: new Date().toISOString()
  });
}

function stripeId(value: string | { id?: string } | null) {
  if (!value) return '';
  return typeof value === 'string' ? value : value.id ?? '';
}

function readUnixTimestamp(value: object, key: string) {
  const record = value as Record<string, unknown>;
  return typeof record[key] === 'number' ? record[key] : 0;
}
