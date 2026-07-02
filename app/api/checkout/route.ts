import { NextResponse } from 'next/server';
import { createCheckoutSession } from '@/src/lib/stripe';

export async function POST() {
  const result = await createCheckoutSession();
  if (result.type === 'not_configured') {
    return NextResponse.json(
      {
        error: result.error,
        missing: ['STRIPE_SECRET_KEY', 'STRIPE_PRICE_ID_MONTHLY', 'STRIPE_PAYMENT_LINK_URL']
      },
      { status: 503 }
    );
  }

  return NextResponse.json(result);
}
