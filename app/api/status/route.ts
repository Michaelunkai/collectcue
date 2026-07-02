import { NextResponse } from 'next/server';
import { paymentStatus } from '@/src/lib/payment';
import { listInvoices } from '@/src/lib/storage';
import { isSupabaseConfigured } from '@/src/lib/supabase-storage';

export async function GET() {
  const invoices = await listInvoices();
  const overdue = invoices.filter((invoice) => invoice.status === 'overdue').length;
  const totalOpen = invoices.reduce((sum, invoice) => (invoice.status !== 'paid' ? sum + invoice.amount : sum), 0);
  return NextResponse.json({
    payment: paymentStatus(),
    database: {
      mode: isSupabaseConfigured() ? 'supabase' : 'file',
      supabaseConfigured: isSupabaseConfigured()
    },
    invoiceCount: invoices.length,
    overdue,
    totalOpen
  });
}
