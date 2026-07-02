import { NextResponse } from 'next/server';
import { z } from 'zod';
import { listLeads, saveLead } from '@/src/lib/storage';

const leadSchema = z.object({
  email: z.string().email(),
  businessType: z.string().min(2).max(80),
  invoiceVolume: z.string().min(1).max(80),
  collectionPain: z.string().max(240).default(''),
  source: z.string().min(1).max(80).default('app')
});

export async function GET() {
  const leads = await listLeads();
  return NextResponse.json({ leadCount: leads.length, leads });
}

export async function POST(request: Request) {
  const parsed = leadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid lead details.', issues: parsed.error.flatten() }, { status: 400 });
  }

  const lead = await saveLead({
    ...parsed.data,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString()
  });

  return NextResponse.json({ lead }, { status: 201 });
}
