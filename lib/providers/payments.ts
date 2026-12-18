import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';
import { callJson, formEncode, need, ProviderError } from './http.ts';

// La app nunca recibe ni guarda números de tarjeta: el proveedor muestra su propia
// página de pago y nos avisa el resultado (webhook).
export type Method = 'tarjeta' | 'oxxo' | 'spei';
export type PayStatus = 'pagado' | 'pendiente' | 'fallido';
export interface Checkout { ref: string; status: 'pagado' | 'pendiente'; redirectUrl?: string; instructions?: string }
export interface ChargeContext { paymentId: string; appointmentId: string; successUrl: string; cancelUrl: string; alias: string }
export interface Lookup { status: PayStatus; url?: string; urlLabel?: string }
export interface PaymentsProvider {
  name: string;
  methods: Method[];            // formas de pago que se ofrecen
  promoMethod: Method;          // la promoción de primera consulta solo aplica con esta
  minLeadMs(method: Method): number; // anticipación mínima entre el pago y la consulta
  charge(amountCents: number, method: Method, description: string, ctx: ChargeContext): Promise<Checkout>;
  lookup(ref: string): Promise<Lookup>;
  cancel(ref: string): Promise<void>;
  refund(ref: string, amountCents: number): Promise<void>;
  parseWebhook(raw: string, headers: Headers, now?: number): { ref: string; status: PayStatus } | null;
}

const DAY = 24 * 3600_000;
const testProvider: PaymentsProvider = {
  name: 'prueba',
  methods: ['tarjeta', 'oxxo', 'spei'],
  promoMethod: 'tarjeta',
  minLeadMs: (m) => (m === 'tarjeta' ? 0 : DAY),
  async charge(_amount, method) {
    const ref = 'prueba_' + randomUUID();
    if (method === 'tarjeta') return { ref, status: 'pagado' };
    return { ref, status: 'pendiente', instructions: method === 'oxxo' ? 'Referencia OXXO de prueba.' : 'CLABE de prueba.' };
  },
  async lookup() { return { status: 'pendiente' }; },
  async cancel() {},
  async refund() {},
  parseWebhook() { return null; },
};

// ---------- Stripe (México: tarjeta, OXXO y transferencia SPEI en una página de pago de Stripe)
const API = 'https://api.stripe.com/v1';
type Session = {
  id: string; url: string | null; status: 'open' | 'complete' | 'expired'; payment_status: 'paid' | 'unpaid' | 'no_payment_required';
  payment_intent: null | string | { id: string; status: string; next_action?: { oxxo_display_details?: { hosted_voucher_url?: string }; display_bank_transfer_instructions?: { hosted_instructions_url?: string } } };
};
function stripe<T>(path: string, params?: Record<string, unknown>, idem?: string): Promise<T> {
  const headers: Record<string, string> = { Authorization: `Bearer ${need('STRIPE_SECRET_KEY')}`, 'Stripe-Version': '2024-06-20' };
  if (idem) headers['Idempotency-Key'] = idem;
  if (!params) return callJson<T>(API + path, { headers }, 'Stripe');
  headers['Content-Type'] = 'application/x-www-form-urlencoded';
  return callJson<T>(API + path, { method: 'POST', headers, body: formEncode(params).toString() }, 'Stripe');
}

export function verifyStripeSignature(raw: string, header: string | null, secret: string, now = Date.now()): boolean {
  if (!header) return false;
  const parts = header.split(',').map((p) => p.split('=') as [string, string]);
  const t = parts.find(([k]) => k === 't')?.[1];
  const sigs = parts.filter(([k]) => k === 'v1').map(([, v]) => v);
  if (!t || !sigs.length || Math.abs(now / 1000 - Number(t)) > 300) return false;
  const expected = Buffer.from(createHmac('sha256', secret).update(`${t}.${raw}`).digest('hex'));
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), expected));
}

export const stripeProvider: PaymentsProvider = {
  name: 'stripe',
  methods: ['tarjeta', 'oxxo', 'spei'],
  promoMethod: 'tarjeta',
  minLeadMs: (m) => (m === 'tarjeta' ? 0 : DAY),
  async charge(amount, method, description, ctx) {
    const pmType = { tarjeta: 'card', oxxo: 'oxxo', spei: 'customer_balance' }[method];
    const params: Record<string, unknown> = {
      mode: 'payment', locale: 'es-419', client_reference_id: ctx.appointmentId,
      success_url: ctx.successUrl, cancel_url: ctx.cancelUrl,
      expires_at: Math.floor(Date.now() / 1000) + 31 * 60,
      payment_method_types: [pmType],
      line_items: [{ quantity: 1, price_data: { currency: 'mxn', unit_amount: amount, product_data: { name: description } } }],
      metadata: { appointment_id: ctx.appointmentId, payment_id: ctx.paymentId },
      payment_intent_data: { metadata: { appointment_id: ctx.appointmentId, payment_id: ctx.paymentId } },
    };
    if (method === 'oxxo') params.payment_method_options = { oxxo: { expires_after_days: 1 } };
    if (method === 'spei') {
      // SPEI necesita un «cliente» en Stripe; se crea sin nombre ni correo, solo con el alias.
      const c = await stripe<{ id: string }>('/customers', { description: ctx.alias }, ctx.paymentId + '-cus');
      params.customer = c.id;
      params.payment_method_options = { customer_balance: { funding_type: 'bank_transfer', bank_transfer: { type: 'mx_bank_transfer' } } };
    }
    const s = await stripe<Session>('/checkout/sessions', params, ctx.paymentId);
    if (!s.url) throw new ProviderError('Stripe no devolvió la página de pago.');
    return { ref: s.id, status: 'pendiente', redirectUrl: s.url };
  },
  async lookup(ref) {
    const s = await stripe<Session>(`/checkout/sessions/${encodeURIComponent(ref)}?expand[]=payment_intent`);
    const pi = typeof s.payment_intent === 'object' ? s.payment_intent : null;
    if (s.payment_status === 'paid') return { status: 'pagado' };
    if (s.status === 'expired' || pi?.status === 'canceled') return { status: 'fallido' };
    if (s.status === 'open' && s.url) return { status: 'pendiente', url: s.url, urlLabel: 'Continuar con el pago' };
    const voucher = pi?.next_action?.oxxo_display_details?.hosted_voucher_url;
    if (voucher) return { status: 'pendiente', url: voucher, urlLabel: 'Ver ficha para pagar en OXXO' };
    const spei = pi?.next_action?.display_bank_transfer_instructions?.hosted_instructions_url;
    if (spei) return { status: 'pendiente', url: spei, urlLabel: 'Ver datos para transferir' };
    return { status: 'pendiente' };
  },
  async cancel(ref) {
    const s = await stripe<Session>(`/checkout/sessions/${encodeURIComponent(ref)}`);
    if (s.status === 'open') { await stripe(`/checkout/sessions/${encodeURIComponent(ref)}/expire`, {}); return; }
    const pi = typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id;
    if (pi && s.payment_status !== 'paid') await stripe(`/payment_intents/${pi}/cancel`, {});
  },
  async refund(ref, amount) {
    const s = await stripe<Session>(`/checkout/sessions/${encodeURIComponent(ref)}`);
    const pi = typeof s.payment_intent === 'string' ? s.payment_intent : s.payment_intent?.id;
    if (!pi) throw new ProviderError('Ese pago no tiene un cobro que devolver.');
    await stripe('/refunds', { payment_intent: pi, amount }, 'refund-' + ref);
  },
  parseWebhook(raw, headers, now) {
    if (!verifyStripeSignature(raw, headers.get('stripe-signature'), need('STRIPE_WEBHOOK_SECRET'), now)) throw new ProviderError('Firma inválida');
    const ev = JSON.parse(raw) as { type: string; data: { object: { id: string; payment_status?: string } } };
    const o = ev.data.object;
    switch (ev.type) {
      case 'checkout.session.completed': return { ref: o.id, status: o.payment_status === 'paid' ? 'pagado' : 'pendiente' };
      case 'checkout.session.async_payment_succeeded': return { ref: o.id, status: 'pagado' };
      case 'checkout.session.async_payment_failed':
      case 'checkout.session.expired': return { ref: o.id, status: 'fallido' };
      default: return null;
    }
  },
};

// ---------- Transferencia directa a tu cuenta (sin comisión). Alguien revisa el banco y confirma en el panel.
const REF_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
export function transferDetails() {
  const clabe = need('TRANSFER_CLABE').replace(/\D/g, '');
  if (!/^\d{16,18}$/.test(clabe)) throw new ProviderError('TRANSFER_CLABE debe ser la CLABE de 18 dígitos o el número de tarjeta de débito de 16.');
  return { clabe, bank: process.env.TRANSFER_BANK || '', holder: need('TRANSFER_HOLDER') };
}
export const transferProvider: PaymentsProvider = {
  name: 'transferencia',
  methods: ['spei'],
  promoMethod: 'spei',
  minLeadMs: () => Number(process.env.TRANSFER_MIN_HOURS || 3) * 3600_000,
  async charge() {
    transferDetails(); // falla aquí si falta configurar la cuenta
    const bytes = randomUUID().replace(/-/g, '');
    let ref = 'AMP';
    for (let i = 0; i < 6; i++) ref += REF_CHARS[parseInt(bytes.slice(i * 2, i * 2 + 2), 16) % REF_CHARS.length];
    return { ref, status: 'pendiente' };
  },
  async lookup() { return { status: 'pendiente' }; },
  async cancel() {},
  async refund() { throw new ProviderError('Las transferencias se devuelven a mano.'); },
  parseWebhook() { return null; },
};

export function payments(): PaymentsProvider {
  const p = process.env.PAYMENTS_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  if (p === 'stripe') return stripeProvider;
  if (p === 'transferencia') return transferProvider;
  throw new Error(`Proveedor de pagos «${p}» no existe. Usa "prueba", "transferencia" o "stripe".`);
}
export const METHOD_LABEL: Record<Method, string> = { tarjeta: 'tarjeta', oxxo: 'OXXO', spei: 'transferencia' };
// Texto corto para avisar con qué forma de pago aplica la promoción.
export function promoNote(): string {
  const p = payments();
  return p.methods.length > 1 ? ` pagando con ${METHOD_LABEL[p.promoMethod]}` : '';
}
