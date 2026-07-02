import { NextResponse } from 'next/server';
import { z } from 'zod';
import { listInvoices, updateInvoiceStatus } from '@/src/lib/storage';

const statusSchema = z.object({
  id: z.string().min(1),
  status: z.enum(['draft', 'sent', 'paid', 'overdue'])
});

export async function GET() {
  const invoices = await listInvoices();
  return NextResponse.json({ invoices });
}

export async function PATCH(request: Request) {
  const parsed = statusSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid invoice status update.', issues: parsed.error.flatten() }, { status: 400 });
  }

  const invoice = await updateInvoiceStatus(parsed.data.id, parsed.data.status);
  if (!invoice) {
    return NextResponse.json({ error: 'Invoice not found.' }, { status: 404 });
  }

  return NextResponse.json({ invoice });
}
