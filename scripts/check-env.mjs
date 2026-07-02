const env = process.env;

const hasPaymentLink = Boolean(env.STRIPE_PAYMENT_LINK_URL);
const hasCheckout = Boolean(env.STRIPE_SECRET_KEY && env.STRIPE_PRICE_ID_MONTHLY);
const hasWebhook = Boolean(env.STRIPE_WEBHOOK_SECRET);
const hasAppUrl = Boolean(env.NEXT_PUBLIC_APP_URL);
const hasSupabase = Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
const canAcceptLivePayments = hasPaymentLink || hasCheckout;
const nextRequired = [];

if (!hasAppUrl) nextRequired.push('NEXT_PUBLIC_APP_URL');
if (!canAcceptLivePayments) nextRequired.push('STRIPE_PAYMENT_LINK_URL or STRIPE_SECRET_KEY + STRIPE_PRICE_ID_MONTHLY');
if (hasCheckout && !hasWebhook) nextRequired.push('STRIPE_WEBHOOK_SECRET for subscription lifecycle tracking');

const report = {
  NEXT_PUBLIC_APP_URL: hasAppUrl ? 'set' : 'missing',
  STRIPE_PAYMENT_LINK_URL: hasPaymentLink ? 'set' : 'missing',
  STRIPE_SECRET_KEY: env.STRIPE_SECRET_KEY ? 'set' : 'missing',
  STRIPE_PRICE_ID_MONTHLY: env.STRIPE_PRICE_ID_MONTHLY ? 'set' : 'missing',
  STRIPE_WEBHOOK_SECRET: hasWebhook ? 'set' : 'missing',
  SUPABASE_URL: env.SUPABASE_URL ? 'set' : 'missing',
  SUPABASE_SERVICE_ROLE_KEY: env.SUPABASE_SERVICE_ROLE_KEY ? 'set' : 'missing',
  revenueStatus: canAcceptLivePayments ? 'can_accept_live_payments' : 'blocked_missing_user_owned_stripe_env',
  paymentMode: hasPaymentLink ? 'payment_link' : hasCheckout ? 'stripe_checkout' : 'not_configured',
  databaseMode: hasSupabase ? 'supabase' : 'file',
  canAcceptLivePayments,
  recommendedFastestActivation: canAcceptLivePayments ? 'none' : 'set STRIPE_PAYMENT_LINK_URL to a live Stripe Payment Link',
  nextRequired
};

console.log(JSON.stringify(report, null, 2));

if (process.argv.includes('--require-live-payments') && !canAcceptLivePayments) {
  console.error('PAYMENT_ACTIVATION_BLOCKED_BY_MISSING_USER_OWNED_STRIPE_ENV');
  process.exit(1);
}
