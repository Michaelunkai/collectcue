import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { listInvoices, listLeads, listSubscriptions, saveInvoice, saveLead, updateInvoiceStatus, upsertSubscription, type StoredInvoice, type StoredLead, type StoredSubscription } from '../src/lib/storage';

let tempDir = '';

const invoice: StoredInvoice = {
  id: 'invoice-1',
  status: 'overdue',
  createdAt: '2026-07-01T12:00:00.000Z',
  clientName: 'Acme',
  clientEmail: 'ap@acme.example',
  invoiceNumber: 'INV-1',
  amount: 1000,
  currency: 'USD',
  dueDate: '2026-06-01',
  workDescription: 'consulting',
  paymentLink: '',
  tone: 'firm'
};

beforeEach(async () => {
  tempDir = await mkdtemp(path.join(os.tmpdir(), 'collectcue-storage-'));
  process.env.COLLECTCUE_DATA_PATH = path.join(tempDir, 'invoices.json');
  process.env.COLLECTCUE_LEADS_PATH = path.join(tempDir, 'leads.json');
  process.env.COLLECTCUE_SUBSCRIPTIONS_PATH = path.join(tempDir, 'subscriptions.json');
});

afterEach(async () => {
  delete process.env.COLLECTCUE_DATA_PATH;
  delete process.env.COLLECTCUE_LEADS_PATH;
  delete process.env.COLLECTCUE_SUBSCRIPTIONS_PATH;
  await rm(tempDir, { recursive: true, force: true });
});

describe('invoice storage', () => {
  it('saves and lists invoices', async () => {
    await saveInvoice(invoice);
    await expect(listInvoices()).resolves.toEqual([invoice]);
  });

  it('updates invoice status', async () => {
    await saveInvoice(invoice);
    const updated = await updateInvoiceStatus(invoice.id, 'paid');
    expect(updated?.status).toBe('paid');
    await expect(listInvoices()).resolves.toMatchObject([{ id: invoice.id, status: 'paid' }]);
  });

  it('returns null when updating a missing invoice', async () => {
    await expect(updateInvoiceStatus('missing', 'paid')).resolves.toBeNull();
  });

  it('saves and deduplicates purchase-intent leads by email', async () => {
    const lead: StoredLead = {
      id: 'lead-1',
      email: 'owner@example.com',
      businessType: 'agency',
      invoiceVolume: '10-25/month',
      collectionPain: 'Need cleaner follow-up reminders',
      source: 'test',
      createdAt: '2026-07-01T12:00:00.000Z'
    };

    await saveLead(lead);
    await saveLead({ ...lead, id: 'lead-2', businessType: 'consultant' });

    await expect(listLeads()).resolves.toMatchObject([
      { id: 'lead-2', email: 'owner@example.com', businessType: 'consultant', collectionPain: 'Need cleaner follow-up reminders' }
    ]);
  });

  it('upserts subscription state by Stripe identifiers', async () => {
    const subscription: StoredSubscription = {
      customerId: 'cus_123',
      subscriptionId: 'sub_123',
      status: 'active',
      currentPeriodEnd: '2026-08-01T00:00:00.000Z',
      updatedAt: '2026-07-01T12:00:00.000Z'
    };

    await upsertSubscription(subscription);
    await upsertSubscription({ ...subscription, status: 'past_due', updatedAt: '2026-07-02T12:00:00.000Z' });

    await expect(listSubscriptions()).resolves.toEqual([
      { ...subscription, status: 'past_due', updatedAt: '2026-07-02T12:00:00.000Z' }
    ]);
  });
});
