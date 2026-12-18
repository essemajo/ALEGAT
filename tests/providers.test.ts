import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.ALEGATO_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'alegato-prov-'));
Object.assign(process.env, {
  PAYMENTS_PROVIDER: 'stripe', STRIPE_SECRET_KEY: 'sk_test_x', STRIPE_WEBHOOK_SECRET: 'whsec_x',
  MAIL_PROVIDER: 'brevo', BREVO_API_KEY: 'bk', MAIL_FROM: 'Alegato <codigos@alegato.mx>',
  VIDEO_PROVIDER: 'daily', DAILY_API_KEY: 'dk', DAILY_DOMAIN: 'alegato.daily.co',
});

// Simula las respuestas de Stripe, Twilio y Daily y guarda lo que la app les manda.
type Call = { url: string; method: string; body: string; headers: Record<string, string> };
const calls: Call[] = [];
let sessionState: Record<string, unknown> = {};
let refundFails = false;
globalThis.fetch = (async (input: string | URL, init: RequestInit = {}) => {
  const url = String(input);
  const call = { url, method: init.method ?? 'GET', body: String(init.body ?? ''), headers: init.headers as Record<string, string> };
  calls.push(call);
  const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status });
  if (url.endsWith('/v1/customers')) return json({ id: 'cus_1' });
  if (url.endsWith('/v1/checkout/sessions')) return json({ id: 'cs_' + calls.length, url: 'https://checkout.stripe.com/c/pay/x', status: 'open', payment_status: 'unpaid' });
  if (url.includes('/v1/checkout/sessions/')) return json({ id: 'cs', url: null, status: 'complete', payment_status: 'unpaid', payment_intent: 'pi_1', ...sessionState });
  if (url.endsWith('/v1/refunds')) return refundFails ? json({ error: { message: 'oxxo no admite reembolsos' } }, 400) : json({ id: 're_1' });
  if (url.includes('api.brevo.com')) return json({ messageId: 'm1' }, 201);
  if (url.endsWith('/v1/rooms')) return json({ name: 'x' });
  if (url.endsWith('/v1/meeting-tokens')) return json({ token: 'tok123' });
  return json({ error: 'no simulado' }, 404);
}) as typeof fetch;

const auth = await import('../lib/auth.ts');
const cases = await import('../lib/cases.ts');
const { verifyStripeSignature, stripeProvider } = await import('../lib/providers/payments.ts');
const { video } = await import('../lib/providers/video.ts');
const { one } = await import('../lib/db.ts');

function signed(body: object, secret = 'whsec_x', t = Math.floor(Date.now() / 1000)) {
  const raw = JSON.stringify(body);
  const sig = createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex');
  return { raw, headers: new Headers({ 'stripe-signature': `t=${t},v1=${sig}` }) };
}

test('Stripe: firma del webhook', () => {
  const { raw, headers } = signed({ a: 1 });
  assert.ok(verifyStripeSignature(raw, headers.get('stripe-signature'), 'whsec_x'));
  assert.ok(!verifyStripeSignature(raw + ' ', headers.get('stripe-signature'), 'whsec_x'));
  assert.ok(!verifyStripeSignature(raw, headers.get('stripe-signature'), 'otro'));
  const viejo = signed({ a: 1 }, 'whsec_x', Math.floor(Date.now() / 1000) - 600);
  assert.ok(!verifyStripeSignature(viejo.raw, viejo.headers.get('stripe-signature'), 'whsec_x'));
});

test('Stripe: tarjeta abre la página de pago con el precio de promoción y el webhook confirma', async () => {
  const u = auth.createClient('c5511112222@prueba.mx', 'Ciudad de México', { marketing: false });
  const slot = cases.availability()[1].slots.find((s) => s.free)!.slot;
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot, duration: 30, anonymous: true });
  const res = await cases.payAppointment(id, u.id, 'tarjeta', { successUrl: 'https://app/ok', cancelUrl: 'https://app/no' });
  assert.equal(res.redirectUrl, 'https://checkout.stripe.com/c/pay/x');
  const body = new URLSearchParams(calls.at(-1)!.body);
  assert.equal(body.get('line_items[0][price_data][unit_amount]'), '19900');
  assert.equal(body.get('line_items[0][price_data][currency]'), 'mxn');
  assert.equal(body.get('payment_method_types[0]'), 'card');
  assert.equal(calls.at(-1)!.headers['Authorization'], 'Bearer sk_test_x');
  assert.equal(cases.getAppointment(id)!.status, 'pendiente_pago');
  await assert.rejects(cases.payAppointment(id, u.id, 'tarjeta'), /pago en curso/);
  // El horario sigue apartado aunque pasen los 15 minutos, porque hay un pago en curso.
  assert.ok(cases.takenSlots().has(slot));

  const { raw, headers } = signed({ type: 'checkout.session.completed', data: { object: { id: res.ref, payment_status: 'paid' } } });
  const ev = stripeProvider.parseWebhook(raw, headers)!;
  await cases.applyPaymentStatus(ev.ref, ev.status);
  await cases.applyPaymentStatus(ev.ref, ev.status); // repetido: no cambia nada
  assert.equal(cases.getAppointment(id)!.status, 'confirmada');
  assert.throws(() => stripeProvider.parseWebhook(raw + 'x', headers), /Firma/);
});

test('Stripe: SPEI crea cliente anónimo; OXXO solo con un día de anticipación; reembolso que falla queda para hacerse a mano', async () => {
  const u = auth.createClient('c5533334444@prueba.mx', 'Ciudad de México', { marketing: false });
  const hoy = cases.availability()[0].slots.find((s) => s.free && Date.parse(s.slot.replace(' ', 'T') + ':00-06:00') - Date.now() < 86400_000);
  if (hoy) {
    const idHoy = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'chat', slot: hoy.slot, duration: 30, anonymous: true });
    await assert.rejects(cases.payAppointment(idHoy, u.id, 'oxxo'), /un día de anticipación/);
  }
  const slot = cases.availability()[3].slots.find((s) => s.free)!.slot;
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'llamada', slot, duration: 60, anonymous: true, otherParty: 'Empresa Conflictiva' });
  cases.addConflictParty('empresa conflictiva');
  const res = await cases.payAppointment(id, u.id, 'spei', { successUrl: 'https://app/ok', cancelUrl: 'https://app/no' });
  const cus = calls.find((c) => c.url.endsWith('/v1/customers'))!;
  assert.ok(!cus.body.includes('prueba.mx'), 'no se manda el correo a Stripe');
  const body = new URLSearchParams(calls.at(-1)!.body);
  assert.equal(body.get('payment_method_types[0]'), 'customer_balance');
  assert.equal(body.get('payment_method_options[customer_balance][bank_transfer][type]'), 'mx_bank_transfer');
  assert.equal(body.get('line_items[0][price_data][unit_amount]'), '50000');

  sessionState = { payment_status: 'paid' };
  await cases.syncPayment(id); // el cliente regresa de Stripe antes que llegue el webhook
  assert.equal(cases.getAppointment(id)!.status, 'revision_conflicto');
  refundFails = true;
  await cases.resolveConflict(id, true);
  assert.equal(cases.getAppointment(id)!.status, 'cancelada');
  assert.equal(cases.paymentsNeedingManualRefund().length, 1);
  cases.markManualRefundDone(id);
  assert.equal(cases.paymentsNeedingManualRefund().length, 0);
  assert.equal(one<{ status: string }>('SELECT status FROM payments WHERE provider_ref = ?', res.ref)!.status, 'reembolsado');
  refundFails = false; sessionState = {};
});

test('Brevo manda el código por correo y Daily crea una sala privada sin grabación', async () => {
  await auth.requestOtp('Cliente@Ejemplo.com');
  const sent = calls.find((c) => c.url.includes('api.brevo.com'))!;
  assert.equal(sent.headers['api-key'], 'bk');
  const body = JSON.parse(sent.body);
  assert.deepEqual(body.to, [{ email: 'cliente@ejemplo.com' }]);
  assert.deepEqual(body.sender, { name: 'Alegato', email: 'codigos@alegato.mx' });
  assert.match(body.subject, /^\d{6} es tu código de Alegato$/);
  assert.ok(body.htmlContent.includes(body.subject.slice(0, 6)));

  const room = await video().roomFor({ appointmentId: 'a1', startsAt: Date.now() + 3600_000, durationMin: 30, audioOnly: true, userName: 'Cliente 1', isLawyer: false });
  assert.equal(room.kind, 'externa');
  assert.match((room as { url: string }).url, /^https:\/\/alegato\.daily\.co\/alegato-[0-9a-f]{20}\?t=tok123$/);
  const created = JSON.parse(calls.find((c) => c.url.endsWith('/v1/rooms'))!.body);
  assert.equal(created.privacy, 'private');
  assert.equal(created.properties.max_participants, 2);
  assert.equal(created.properties.enable_recording, false);
  assert.equal(created.properties.start_video_off, true);
});
