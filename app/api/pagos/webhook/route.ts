import { NextResponse, type NextRequest } from 'next/server';
import { applyPaymentStatus } from '@/lib/cases.ts';
import { payments } from '@/lib/providers/payments.ts';

// Aviso del proveedor de pagos (Stripe → «Webhooks»). Solo se acepta con firma válida.
export async function POST(req: NextRequest) {
  const raw = await req.text();
  let ev;
  try {
    ev = payments().parseWebhook(raw, req.headers);
  } catch {
    return NextResponse.json({ error: 'firma' }, { status: 400 });
  }
  if (ev) {
    try { await applyPaymentStatus(ev.ref, ev.status); }
    catch (e) { console.error('webhook', e); return NextResponse.json({ error: 'reintentar' }, { status: 500 }); }
  }
  return NextResponse.json({ ok: true });
}
