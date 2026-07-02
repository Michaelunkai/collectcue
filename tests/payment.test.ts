import { describe, expect, it } from 'vitest';
import { getPaymentMode, paymentStatus } from '../src/lib/payment';

describe('payment mode', () => {
  it('detects missing payment configuration', () => {
    expect(getPaymentMode({} as unknown as NodeJS.ProcessEnv)).toBe('not_configured');
    expect(paymentStatus({} as unknown as NodeJS.ProcessEnv).canAcceptLivePayments).toBe(false);
    expect(paymentStatus({} as unknown as NodeJS.ProcessEnv).webhookConfigured).toBe(false);
  });

  it('uses payment link fallback', () => {
    expect(getPaymentMode({ STRIPE_PAYMENT_LINK_URL: 'https://buy.stripe.com/x' } as unknown as NodeJS.ProcessEnv)).toBe('payment_link');
  });

  it('uses checkout when key and price are present', () => {
    expect(getPaymentMode({ STRIPE_SECRET_KEY: 'sk_test_x', STRIPE_PRICE_ID_MONTHLY: 'price_x' } as unknown as NodeJS.ProcessEnv)).toBe('stripe_checkout');
  });

  it('reports webhook readiness separately from checkout readiness', () => {
    const status = paymentStatus({
      STRIPE_SECRET_KEY: 'sk_test_x',
      STRIPE_PRICE_ID_MONTHLY: 'price_x',
      STRIPE_WEBHOOK_SECRET: 'whsec_x'
    } as unknown as NodeJS.ProcessEnv);

    expect(status.canAcceptLivePayments).toBe(true);
    expect(status.webhookConfigured).toBe(true);
  });
});
