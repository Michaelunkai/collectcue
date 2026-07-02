import type { StoredInvoice, StoredLead, StoredSubscription } from './storage';

type SupabaseInvoiceRow = {
  id: string;
  client_name: string;
  client_email: string;
  invoice_number: string;
  amount: number;
  currency: string;
  due_date: string;
  work_description: string;
  payment_link: string;
  tone: StoredInvoice['tone'];
  status: StoredInvoice['status'];
  created_at: string;
};

type SupabaseLeadRow = {
  id: string;
  email: string;
  business_type: string;
  invoice_volume: string;
  collection_pain: string;
  source: string;
  created_at: string;
};

type SupabaseSubscriptionRow = {
  user_id: string;
  stripe_customer_id: string;
  stripe_subscription_id: string;
  status: string;
  current_period_end: string;
  updated_at: string;
};

export function isSupabaseConfigured(env: NodeJS.ProcessEnv = process.env) {
  return Boolean(env.SUPABASE_URL && env.SUPABASE_SERVICE_ROLE_KEY);
}

export async function listSupabaseInvoices() {
  const rows = await supabaseRequest<SupabaseInvoiceRow[]>('invoices?select=*&order=created_at.desc&limit=500');
  return rows.map(invoiceFromRow);
}

export async function saveSupabaseInvoice(invoice: StoredInvoice) {
  const rows = await supabaseRequest<SupabaseInvoiceRow[]>('invoices', {
    method: 'POST',
    body: JSON.stringify([invoiceToRow(invoice)]),
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' }
  });
  return rows[0] ? invoiceFromRow(rows[0]) : invoice;
}

export async function updateSupabaseInvoiceStatus(id: string, status: StoredInvoice['status']) {
  const rows = await supabaseRequest<SupabaseInvoiceRow[]>(`invoices?id=eq.${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ status }),
    headers: { Prefer: 'return=representation' }
  });
  return rows[0] ? invoiceFromRow(rows[0]) : null;
}

export async function listSupabaseLeads() {
  const rows = await supabaseRequest<SupabaseLeadRow[]>('purchase_intent_leads?select=*&order=created_at.desc&limit=1000');
  return rows.map(leadFromRow);
}

export async function saveSupabaseLead(lead: StoredLead) {
  const rows = await supabaseRequest<SupabaseLeadRow[]>('purchase_intent_leads?on_conflict=email', {
    method: 'POST',
    body: JSON.stringify([leadToRow(lead)]),
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' }
  });
  return rows[0] ? leadFromRow(rows[0]) : lead;
}

export async function listSupabaseSubscriptions() {
  const rows = await supabaseRequest<SupabaseSubscriptionRow[]>('subscriptions?select=*&order=updated_at.desc&limit=1000');
  return rows.map(subscriptionFromRow);
}

export async function upsertSupabaseSubscription(subscription: StoredSubscription) {
  const rows = await supabaseRequest<SupabaseSubscriptionRow[]>('subscriptions?on_conflict=user_id', {
    method: 'POST',
    body: JSON.stringify([subscriptionToRow(subscription)]),
    headers: { Prefer: 'resolution=merge-duplicates,return=representation' }
  });
  return rows[0] ? subscriptionFromRow(rows[0]) : subscription;
}

async function supabaseRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  const url = `${process.env.SUPABASE_URL?.replace(/\/$/, '')}/rest/v1/${path}`;
  const response = await fetch(url, {
    ...init,
    headers: {
      apikey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? '',
      Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''}`,
      'Content-Type': 'application/json',
      ...(init.headers ?? {})
    },
    cache: 'no-store'
  });

  if (!response.ok) throw new Error(`Supabase request failed: ${response.status}`);
  return response.json() as Promise<T>;
}

function invoiceToRow(invoice: StoredInvoice): SupabaseInvoiceRow {
  return {
    id: invoice.id,
    client_name: invoice.clientName,
    client_email: invoice.clientEmail,
    invoice_number: invoice.invoiceNumber,
    amount: invoice.amount,
    currency: invoice.currency,
    due_date: invoice.dueDate,
    work_description: invoice.workDescription,
    payment_link: invoice.paymentLink,
    tone: invoice.tone,
    status: invoice.status,
    created_at: invoice.createdAt
  };
}

function invoiceFromRow(row: SupabaseInvoiceRow): StoredInvoice {
  return {
    id: row.id,
    clientName: row.client_name,
    clientEmail: row.client_email,
    invoiceNumber: row.invoice_number,
    amount: Number(row.amount),
    currency: row.currency,
    dueDate: row.due_date,
    workDescription: row.work_description,
    paymentLink: row.payment_link,
    tone: row.tone,
    status: row.status,
    createdAt: row.created_at
  };
}

function leadToRow(lead: StoredLead): SupabaseLeadRow {
  return {
    id: lead.id,
    email: lead.email,
    business_type: lead.businessType,
    invoice_volume: lead.invoiceVolume,
    collection_pain: lead.collectionPain,
    source: lead.source,
    created_at: lead.createdAt
  };
}

function leadFromRow(row: SupabaseLeadRow): StoredLead {
  return {
    id: row.id,
    email: row.email,
    businessType: row.business_type,
    invoiceVolume: row.invoice_volume,
    collectionPain: row.collection_pain ?? '',
    source: row.source,
    createdAt: row.created_at
  };
}

function subscriptionToRow(subscription: StoredSubscription): SupabaseSubscriptionRow {
  return {
    user_id: subscription.customerId,
    stripe_customer_id: subscription.customerId,
    stripe_subscription_id: subscription.subscriptionId,
    status: subscription.status,
    current_period_end: subscription.currentPeriodEnd,
    updated_at: subscription.updatedAt
  };
}

function subscriptionFromRow(row: SupabaseSubscriptionRow): StoredSubscription {
  return {
    customerId: row.stripe_customer_id,
    subscriptionId: row.stripe_subscription_id,
    status: row.status,
    currentPeriodEnd: row.current_period_end,
    updatedAt: row.updated_at
  };
}
