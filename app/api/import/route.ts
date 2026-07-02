import { NextResponse } from 'next/server';
import { z } from 'zod';
import { parseInvoiceCsvRows } from '@/src/lib/invoice';
import { saveInvoice } from '@/src/lib/storage';

const importSchema = z.object({
  csv: z.string().min(10).max(200_000)
});

export async function POST(request: Request) {
  const parsed = importSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid CSV import payload.', issues: parsed.error.flatten() }, { status: 400 });
  }

  const result = parseInvoiceCsvRows(parsed.data.csv);
  await Promise.all(result.invoices.map((invoice) => saveInvoice({
    ...invoice,
    createdAt: new Date().toISOString()
  })));

  return NextResponse.json({ importedCount: result.invoices.length, skippedRows: result.skippedRows, invoices: result.invoices });
}
