import Stripe from 'stripe';

export function stripeClient() {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2025-08-27.basil' });
}

export async function createCheckoutSession() {
  if (process.env.STRIPE_PAYMENT_LINK_URL) {
    return { type: 'payment_link' as const, url: process.env.STRIPE_PAYMENT_LINK_URL };
  }

  const stripe = stripeClient();
  const price = process.env.STRIPE_PRICE_ID_MONTHLY;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  if (!stripe || !price) {
    return { type: 'not_configured' as const, error: 'Stripe is not configured.' };
  }

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    line_items: [{ price, quantity: 1 }],
    success_url: `${appUrl}/success`,
    cancel_url: `${appUrl}/cancel`
  });

  return { type: 'stripe_checkout' as const, url: session.url };
}
