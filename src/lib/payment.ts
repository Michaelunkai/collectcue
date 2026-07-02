export type PaymentMode = 'stripe_checkout' | 'payment_link' | 'not_configured';

export function getPaymentMode(env: NodeJS.ProcessEnv = process.env): PaymentMode {
  if (env.STRIPE_SECRET_KEY && env.STRIPE_PRICE_ID_MONTHLY) return 'stripe_checkout';
  if (env.STRIPE_PAYMENT_LINK_URL) return 'payment_link';
  return 'not_configured';
}

export function paymentStatus(env: NodeJS.ProcessEnv = process.env) {
  const mode = getPaymentMode(env);
  return {
    mode,
    canAcceptLivePayments: mode !== 'not_configured',
    webhookConfigured: Boolean(env.STRIPE_WEBHOOK_SECRET),
    missing:
      mode === 'not_configured'
        ? ['STRIPE_SECRET_KEY', 'STRIPE_PRICE_ID_MONTHLY', 'STRIPE_PAYMENT_LINK_URL']
        : []
  };
}
