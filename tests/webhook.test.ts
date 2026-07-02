import { afterEach, describe, expect, it } from 'vitest';
import { POST } from '../app/api/stripe/webhook/route';

describe('Stripe webhook route', () => {
  afterEach(() => {
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_WEBHOOK_SECRET;
  });

  it('fails closed when webhook signing is not configured', async () => {
    const response = await POST(new Request('http://localhost/api/stripe/webhook', {
      method: 'POST',
      body: JSON.stringify({ type: 'checkout.session.completed' })
    }));

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({ error: 'Stripe webhook is not configured.' });
  });
});
