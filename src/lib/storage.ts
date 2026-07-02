import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import type { InvoiceInput } from './invoice';
import { isSupabaseConfigured, listSupabaseInvoices, listSupabaseLeads, listSupabaseSubscriptions, saveSupabaseInvoice, saveSupabaseLead, updateSupabaseInvoiceStatus, upsertSupabaseSubscription } from './supabase-storage';

export type StoredInvoice = InvoiceInput & {
  id: string;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  createdAt: string;
};

export type StoredLead = {
  id: string;
  email: string;
  businessType: string;
  invoiceVolume: string;
  collectionPain: string;
  source: string;
  createdAt: string;
};

export type StoredSubscription = {
  customerId: string;
  subscriptionId: string;
  status: string;
  currentPeriodEnd: string;
  updatedAt: string;
};

function invoiceDbPath() {
  return process.env.COLLECTCUE_DATA_PATH || path.join(process.cwd(), '.data', 'collectcue-invoices.json');
}

function leadDbPath() {
  return process.env.COLLECTCUE_LEADS_PATH || path.join(process.cwd(), '.data', 'collectcue-leads.json');
}

function subscriptionDbPath() {
  return process.env.COLLECTCUE_SUBSCRIPTIONS_PATH || path.join(process.cwd(), '.data', 'collectcue-subscriptions.json');
}

export async function listInvoices(): Promise<StoredInvoice[]> {
  if (isSupabaseConfigured()) return listSupabaseInvoices();
  try {
    const content = await readFile(invoiceDbPath(), 'utf8');
    return JSON.parse(content) as StoredInvoice[];
  } catch {
    return [];
  }
}

export async function saveInvoice(invoice: StoredInvoice) {
  if (isSupabaseConfigured()) return saveSupabaseInvoice(invoice);
  const invoices = await listInvoices();
  const next = [invoice, ...invoices.filter((item) => item.id !== invoice.id)].slice(0, 500);
  await writeInvoices(next);
  return invoice;
}

export async function updateInvoiceStatus(id: string, status: StoredInvoice['status']) {
  if (isSupabaseConfigured()) return updateSupabaseInvoiceStatus(id, status);
  const invoices = await listInvoices();
  const existing = invoices.find((invoice) => invoice.id === id);
  if (!existing) return null;
  const updated = { ...existing, status };
  await writeInvoices(invoices.map((invoice) => invoice.id === id ? updated : invoice));
  return updated;
}

async function writeInvoices(invoices: StoredInvoice[]) {
  const target = invoiceDbPath();
  await writeJson(target, invoices);
}

export async function listLeads(): Promise<StoredLead[]> {
  if (isSupabaseConfigured()) return listSupabaseLeads();
  try {
    const content = await readFile(leadDbPath(), 'utf8');
    return JSON.parse(content) as StoredLead[];
  } catch {
    return [];
  }
}

export async function saveLead(lead: StoredLead) {
  if (isSupabaseConfigured()) return saveSupabaseLead(lead);
  const leads = await listLeads();
  const next = [lead, ...leads.filter((item) => item.email.toLowerCase() !== lead.email.toLowerCase())].slice(0, 1000);
  await writeJson(leadDbPath(), next);
  return lead;
}

export async function listSubscriptions(): Promise<StoredSubscription[]> {
  if (isSupabaseConfigured()) return listSupabaseSubscriptions();
  try {
    const content = await readFile(subscriptionDbPath(), 'utf8');
    return JSON.parse(content) as StoredSubscription[];
  } catch {
    return [];
  }
}

export async function upsertSubscription(subscription: StoredSubscription) {
  if (isSupabaseConfigured()) return upsertSupabaseSubscription(subscription);
  const subscriptions = await listSubscriptions();
  const next = [
    subscription,
    ...subscriptions.filter((item) => item.subscriptionId !== subscription.subscriptionId && item.customerId !== subscription.customerId)
  ].slice(0, 1000);
  await writeJson(subscriptionDbPath(), next);
  return subscription;
}

async function writeJson<T>(target: string, data: T) {
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, JSON.stringify(data, null, 2), 'utf8');
}
