import { NextResponse } from 'next/server';
import { z } from 'zod';
import { buildInvoicePlan } from '@/src/lib/invoice';
import { saveInvoice } from '@/src/lib/storage';

const invoiceSchema = z.object({
  clientName: z.string().min(1).max(120),
  clientEmail: z.string().email().or(z.literal('')),
  invoiceNumber: z.string().min(1).max(80),
  amount: z.coerce.number().min(1).max(1_000_000),
  currency: z.string().min(3).max(3).default('USD'),
  dueDate: z.string().min(10).max(10),
  workDescription: z.string().min(3).max(500),
  paymentLink: z.string().url().or(z.literal('')),
  tone: z.enum(['friendly', 'firm', 'executive', 'final'])
});

export async function POST(request: Request) {
  const parsed = invoiceSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid invoice details.', issues: parsed.error.flatten() }, { status: 400 });
  }

  const plan = buildInvoicePlan(parsed.data);
  await saveInvoice({
    ...parsed.data,
    id: crypto.randomUUID(),
    status: plan.overdueDays > 0 ? 'overdue' : 'sent',
    createdAt: new Date().toISOString()
  });

  return NextResponse.json({ plan });
}
