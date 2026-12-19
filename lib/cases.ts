import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib';
import { all, dataDir, one, run, tx } from './db.ts';
import { blindIndex, decrypt, decryptBuffer, decryptOpt, encrypt, encryptOpt, normalizeName } from './crypto.ts';
import { DOC_TYPES, MODES, PRICES, SERVED_TEXT, STATES_SERVED, type Mode } from './config.ts';
import { AGENDA_TZ, buildDays, isBookable, labelSlot, slotToEpoch, zoneForState } from './schedule.ts';
import { payments, type Lookup, type Method, type PayStatus } from './providers/payments.ts';

export class CaseError extends Error {}

const ACTIVE = "('pendiente_pago','confirmada','revision_conflicto')";
const HOLD_MS = 15 * 60_000;
const DAY_MS = 24 * 3600_000;
const TRANSFER_WINDOW_MS = 60 * 60_000; // tiempo para transferir y avisar

// ---------- Agenda
function releaseExpiredHolds(now = Date.now()) {
  // Transferencias que nunca se avisaron: se sueltan después de una hora.
  run(`UPDATE payments SET status = 'fallido' WHERE provider = 'transferencia' AND status = 'pendiente' AND notified_at IS NULL AND created_at < ?`, now - TRANSFER_WINDOW_MS);
  run(`UPDATE appointments SET status = 'cancelada' WHERE status = 'pendiente_pago' AND created_at < ?
       AND id NOT IN (SELECT appointment_id FROM payments WHERE status IN ('iniciando','pendiente'))`, now - HOLD_MS);
}
export function takenSlots(): Set<string> {
  releaseExpiredHolds();
  return new Set(all<{ slot: string }>(`SELECT slot FROM appointments WHERE status IN ${ACTIVE}`).map((r) => r.slot));
}
export function availability(now = Date.now()) {
  return buildDays(takenSlots(), now);
}
export function servesState(state: string | null): boolean {
  return !!state && (STATES_SERVED as readonly string[]).includes(state);
}
export function isFirstConsult(clientId: string): boolean {
  return !one(`SELECT 1 FROM appointments a JOIN payments p ON p.appointment_id = a.id WHERE a.client_id = ? AND p.status = 'pagado'`, clientId);
}
export function priceFor(clientId: string, duration: number, method: Method = payments().promoMethod): number {
  if (duration === 60) return PRICES.min60;
  return isFirstConsult(clientId) && method === payments().promoMethod ? PRICES.firstConsult : PRICES.min30;
}

export interface NewAppointment { clientId: string; state: string | null; mode: string; slot: string; duration: number; topic?: string; otherParty?: string; anonymous: boolean; phone?: string; companion?: boolean }

// Celular de México: acepta espacios, guiones, +52 o 52 al inicio. Devuelve 10 dígitos o null.
export function normalizePhoneMx(v: string | null | undefined): string | null {
  let d = (v ?? '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('52')) d = d.slice(2);
  if (d.length === 13 && d.startsWith('521')) d = d.slice(3);
  return /^[1-9]\d{9}$/.test(d) ? d : null;
}

export function createAppointment(a: NewAppointment, now = Date.now()): string {
  if (!servesState(a.state)) throw new CaseError(`Por ahora solo atendemos ${SERVED_TEXT}.`);
  if (!(MODES as readonly string[]).includes(a.mode)) throw new CaseError('Elige cómo quieres tu consulta.');
  if (a.duration !== 30 && a.duration !== 60) throw new CaseError('Elige 30 minutos o 1 hora.');
  const other = a.otherParty?.trim().slice(0, 120) || null;
  const phone = a.mode === 'whatsapp' ? normalizePhoneMx(a.phone) : null;
  if (a.mode === 'whatsapp' && !phone) throw new CaseError('Escribe tu número de WhatsApp a 10 dígitos.');
  return tx(() => {
    if (!isBookable(a.slot, takenSlots(), now)) throw new CaseError('Ese horario ya no está disponible. Elige otro.');
    const id = randomUUID();
    run(`INSERT INTO appointments (id, client_id, mode, slot, duration, price_cents, anonymous, status, topic_enc, other_party_enc, other_party_index, phone_enc, companion, created_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      id, a.clientId, a.mode, a.slot, a.duration, priceFor(a.clientId, a.duration), a.anonymous ? 1 : 0, 'pendiente_pago',
      encryptOpt(a.topic?.trim().slice(0, 500)), encryptOpt(other, 'party'), other ? blindIndex(normalizeName(other), 'party') : null, encryptOpt(phone, 'phone'), a.companion ? 1 : 0, now);
    return id;
  });
}

export interface AppointmentView {
  id: string; client_id: string; mode: Mode; slot: string; label: string; duration: number; price_cents: number;
  anonymous: boolean; status: string; topic: string | null; startsAt: number; companion: boolean; phoneEnd: string | null;
}
function view(r: Record<string, unknown>): AppointmentView {
  // La etiqueta va en la hora del estado del cliente, con el nombre de la zona.
  const st = one<{ state: string | null }>('SELECT state FROM users WHERE id = ?', r.client_id as string)?.state;
  return {
    id: r.id as string, client_id: r.client_id as string, mode: r.mode as Mode, slot: r.slot as string, label: labelSlot(r.slot as string, zoneForState(st)),
    duration: r.duration as number, price_cents: r.price_cents as number, anonymous: !!r.anonymous, status: r.status as string,
    topic: decryptOpt(r.topic_enc as string | null), startsAt: slotToEpoch(r.slot as string),
    companion: !!r.companion, phoneEnd: decryptOpt(r.phone_enc as string | null, 'phone')?.slice(-4) ?? null,
  };
}
export function getAppointment(id: string): AppointmentView | null {
  const r = one('SELECT * FROM appointments WHERE id = ?', id);
  return r ? view(r) : null;
}
export function clientAppointments(clientId: string): AppointmentView[] {
  return all('SELECT * FROM appointments WHERE client_id = ? AND status <> ? ORDER BY slot DESC', clientId, 'cancelada').map(view);
}
export function appointmentsOn(date: string): AppointmentView[] {
  return all(`SELECT * FROM appointments WHERE slot LIKE ? AND status IN ('confirmada','revision_conflicto','terminada') ORDER BY slot`, date + '%').map(view);
}
export function upcomingForLawyer(fromSlot: string): AppointmentView[] {
  return all(`SELECT * FROM appointments WHERE slot >= ? AND status IN ('confirmada','revision_conflicto') ORDER BY slot LIMIT 20`, fromSlot).map(view);
}

// ---------- Pagos
// Un pago pasa por: iniciando → pendiente (en la página del proveedor o esperando OXXO/SPEI)
// → pagado | fallido | cancelado. Si llega un pago para una cita que ya no lo necesita, se devuelve.
export interface PayUrls { successUrl: string; cancelUrl: string }

export async function payAppointment(appointmentId: string, clientId: string, method: Method, urls: PayUrls = { successUrl: '', cancelUrl: '' }) {
  const a = getAppointment(appointmentId);
  if (!a || a.client_id !== clientId) throw new CaseError('No encontramos esa cita.');
  if (a.status !== 'pendiente_pago') throw new CaseError('Esta cita ya no está pendiente de pago.');
  if (!payments().methods.includes(method)) throw new CaseError('Elige una forma de pago.');
  const lead = payments().minLeadMs(method);
  if (a.startsAt - Date.now() < lead) {
    throw new CaseError(lead >= DAY_MS ? 'Para pagar en OXXO o por transferencia agenda con al menos un día de anticipación, o paga con tarjeta.'
      : `Para pagar por transferencia agenda con al menos ${Math.round(lead / 3600_000)} horas de anticipación, para que alcancemos a confirmar tu pago.`);
  }
  if (one(`SELECT 1 FROM payments WHERE appointment_id = ? AND status IN ('iniciando','pendiente')`, a.id)) throw new CaseError('Ya tienes un pago en curso para esta cita.');
  const amount = priceFor(clientId, a.duration, method);
  const paymentId = randomUUID();
  const provider = payments();
  run('INSERT INTO payments (id, appointment_id, provider, provider_ref, amount_cents, method, status, created_at) VALUES (?,?,?,?,?,?,?,?)',
    paymentId, a.id, provider.name, null, amount, method, 'iniciando', Date.now());
  let res;
  try {
    res = await provider.charge(amount, method, `Consulta legal · ${labelSlot(a.slot)}`, { paymentId, appointmentId: a.id, alias: clientLabel(clientId).alias, ...urls });
  } catch (e) {
    run(`UPDATE payments SET status = 'fallido' WHERE id = ?`, paymentId);
    console.error('pago', e);
    throw new CaseError('No pudimos abrir el pago. Intenta de nuevo en un momento.');
  }
  tx(() => {
    run('UPDATE appointments SET price_cents = ? WHERE id = ?', amount, a.id);
    run(`UPDATE payments SET provider_ref = ?, status = 'pendiente' WHERE id = ?`, res.ref, paymentId);
  });
  if (res.status === 'pagado') await applyPaymentStatus(res.ref, 'pagado');
  return res;
}

// Aplica lo que diga el proveedor (webhook o consulta directa). Seguro de llamar varias veces.
export async function applyPaymentStatus(ref: string, status: PayStatus): Promise<void> {
  const refundNeeded = tx(() => {
    const p = one<{ id: string; appointment_id: string; status: string; amount_cents: number }>('SELECT * FROM payments WHERE provider_ref = ?', ref);
    if (!p) return null;
    if (status === 'fallido') {
      if (['iniciando', 'pendiente', 'cancelado'].includes(p.status)) run(`UPDATE payments SET status = 'fallido' WHERE id = ?`, p.id);
      return null;
    }
    if (status !== 'pagado' || ['pagado', 'reembolsado', 'reembolso_pendiente'].includes(p.status)) return null;
    run(`UPDATE payments SET status = 'pagado' WHERE id = ?`, p.id);
    const a = one<{ status: string }>('SELECT status FROM appointments WHERE id = ?', p.appointment_id);
    if (a?.status === 'pendiente_pago') { confirmAfterPayment(p.appointment_id); return null; }
    return p; // la cita ya estaba pagada o cancelada: este dinero se devuelve
  });
  if (refundNeeded) await refundPayment(refundNeeded.id);
}

async function refundPayment(paymentId: string) {
  const p = one<{ provider_ref: string; amount_cents: number; provider: string }>('SELECT * FROM payments WHERE id = ?', paymentId);
  if (!p) return;
  try {
    await payments().refund(p.provider_ref, p.amount_cents);
    run(`UPDATE payments SET status = 'reembolsado' WHERE id = ?`, paymentId);
  } catch (e) {
    // OXXO no admite devoluciones automáticas: queda marcado para devolverlo a mano.
    console.error('reembolso', e);
    run(`UPDATE payments SET status = 'reembolso_pendiente' WHERE id = ?`, paymentId);
  }
}

// Al regresar de la página de pago se pregunta al proveedor, por si el aviso (webhook) tarda.
export async function syncPayment(appointmentId: string): Promise<Lookup | null> {
  const p = one<{ provider_ref: string | null; provider: string }>(`SELECT * FROM payments WHERE appointment_id = ? AND status = 'pendiente' ORDER BY created_at DESC LIMIT 1`, appointmentId);
  if (!p?.provider_ref || p.provider !== payments().name || p.provider === 'prueba') return null;
  try {
    const l = await payments().lookup(p.provider_ref);
    if (l.status !== 'pendiente') await applyPaymentStatus(p.provider_ref, l.status);
    return l;
  } catch (e) {
    console.error('consulta de pago', e);
    return null;
  }
}

export async function cancelPendingPayment(appointmentId: string, clientId: string) {
  const a = getAppointment(appointmentId);
  if (!a || a.client_id !== clientId) throw new CaseError('No encontramos esa cita.');
  const p = one<{ id: string; provider_ref: string | null }>(`SELECT * FROM payments WHERE appointment_id = ? AND status = 'pendiente' ORDER BY created_at DESC LIMIT 1`, appointmentId);
  if (!p) return;
  if (p.provider_ref) {
    try { await payments().cancel(p.provider_ref); } catch (e) { console.error('cancelar pago', e); }
  }
  run(`UPDATE payments SET status = 'cancelado' WHERE id = ? AND status = 'pendiente'`, p.id);
  // Se reinicia el apartado de 15 minutos para que pueda elegir otra forma de pago.
  run('UPDATE appointments SET created_at = ? WHERE id = ?', Date.now(), appointmentId);
}

// Al confirmarse el pago se revisa el conflicto de interés. Si hay coincidencia, la cita
// queda en revisión: al cliente no se le dice por qué, para no revelar quién es cliente de la abogada.
function confirmAfterPayment(appointmentId: string) {
  const r = one<{ other_party_index: string | null }>('SELECT other_party_index FROM appointments WHERE id = ?', appointmentId);
  const conflict = r?.other_party_index ? !!one('SELECT 1 FROM conflict_parties WHERE name_index = ?', r.other_party_index) : false;
  run('UPDATE appointments SET status = ? WHERE id = ?', conflict ? 'revision_conflicto' : 'confirmada', appointmentId);
}
// Solo modo de prueba: simula que llegó el pago de OXXO o SPEI.
export async function markPendingPaid(appointmentId: string) {
  const p = one<{ provider_ref: string }>(`SELECT provider_ref FROM payments WHERE appointment_id = ? AND status = 'pendiente' ORDER BY created_at DESC LIMIT 1`, appointmentId);
  if (p) await applyPaymentStatus(p.provider_ref, 'pagado');
}
export function pendingPayment(appointmentId: string) {
  return one<{ method: string; status: string; amount_cents: number; provider: string; provider_ref: string | null; created_at: number; notified_at: number | null }>(
    'SELECT method, status, amount_cents, provider, provider_ref, created_at, notified_at FROM payments WHERE appointment_id = ? ORDER BY created_at DESC LIMIT 1', appointmentId);
}

// ---------- Transferencia directa
export function notifyTransfer(appointmentId: string, clientId: string) {
  const a = getAppointment(appointmentId);
  if (!a || a.client_id !== clientId) throw new CaseError('No encontramos esa cita.');
  const r = run(`UPDATE payments SET notified_at = ? WHERE appointment_id = ? AND provider = 'transferencia' AND status = 'pendiente' AND notified_at IS NULL`, Date.now(), appointmentId);
  if (!r.changes) throw new CaseError('Ese pago ya venció. Vuelve a elegir tu horario.');
}
export function transfersToConfirm() {
  return all<{ provider_ref: string; amount_cents: number; created_at: number; notified_at: number | null; appointment_id: string; slot: string; client_id: string }>(
    `SELECT p.provider_ref, p.amount_cents, p.created_at, p.notified_at, a.id AS appointment_id, a.slot, a.client_id
     FROM payments p JOIN appointments a ON a.id = p.appointment_id
     WHERE p.provider = 'transferencia' AND p.status = 'pendiente' ORDER BY p.notified_at IS NULL, p.notified_at, p.created_at`)
    .map((t) => ({ ...t, label: labelSlot(t.slot), alias: clientLabel(t.client_id).alias }));
}
export async function confirmTransfer(ref: string, arrived: boolean) {
  const p = one<{ appointment_id: string; status: string; amount_cents: number }>(`SELECT * FROM payments WHERE provider_ref = ? AND provider = 'transferencia'`, ref);
  if (!p || p.status !== 'pendiente') throw new CaseError('Ese pago ya se había revisado.');
  const a = getAppointment(p.appointment_id)!;
  if (arrived) {
    await applyPaymentStatus(ref, 'pagado');
    sendMessage(a.client_id, 'lawyer', `Recibimos tu transferencia de ${(p.amount_cents / 100).toFixed(0)} pesos. Tu consulta del ${a.label} quedó confirmada.`);
  } else {
    tx(() => {
      run(`UPDATE payments SET status = 'fallido' WHERE provider_ref = ?`, ref);
      run('UPDATE appointments SET created_at = ? WHERE id = ?', Date.now(), a.id); // 15 min para volver a intentar
    });
    sendMessage(a.client_id, 'lawyer', `No encontramos tu transferencia con referencia ${ref}. Revisa que la CLABE y el monto sean correctos, y vuelve a intentarlo desde «Inicio». Si ya pagaste, respóndenos aquí con tu comprobante.`);
  }
}
export function paymentsNeedingManualRefund() {
  return all<{ appointment_id: string; amount_cents: number; method: string; created_at: number }>(`SELECT appointment_id, amount_cents, method, created_at FROM payments WHERE status = 'reembolso_pendiente' ORDER BY created_at`);
}
export function markManualRefundDone(appointmentId: string) {
  run(`UPDATE payments SET status = 'reembolsado' WHERE appointment_id = ? AND status = 'reembolso_pendiente'`, appointmentId);
}
export function addConflictParty(name: string) {
  run('INSERT OR IGNORE INTO conflict_parties (name_index, added_at) VALUES (?,?)', blindIndex(normalizeName(name), 'party'), Date.now());
}
export async function resolveConflict(appointmentId: string, hasConflict: boolean) {
  const a = getAppointment(appointmentId);
  if (!a || a.status !== 'revision_conflicto') throw new CaseError('Esta cita no está en revisión.');
  if (!hasConflict) { run(`UPDATE appointments SET status = 'confirmada' WHERE id = ?`, a.id); return; }
  run(`UPDATE appointments SET status = 'cancelada' WHERE id = ?`, a.id);
  for (const p of all<{ id: string }>(`SELECT id FROM payments WHERE appointment_id = ? AND status = 'pagado'`, a.id)) await refundPayment(p.id);
}

// ---------- Mensajes
export function messages(clientId: string) {
  return all<{ id: number; sender: 'client' | 'lawyer'; body_enc: string; created_at: number }>(
    'SELECT * FROM messages WHERE client_id = ? ORDER BY id DESC LIMIT 100', clientId).reverse()
    .map((m) => ({ id: m.id, sender: m.sender, body: decrypt(m.body_enc), at: m.created_at }));
}
export function sendMessage(clientId: string, sender: 'client' | 'lawyer', body: string) {
  const text = body.trim().slice(0, 2000);
  if (!text) throw new CaseError('Escribe un mensaje.');
  run('INSERT INTO messages (client_id, sender, body_enc, created_at) VALUES (?,?,?,?)', clientId, sender, encrypt(text), Date.now());
}

// ---------- Expediente: documentos cifrados
const MAX_PDF = 10 * 1024 * 1024;
function docPath(id: string) {
  if (!/^[0-9a-f-]{36}$/.test(id)) throw new CaseError('Documento inválido.');
  return path.join(dataDir(), 'docs', id + '.bin');
}
export async function saveDocument(clientId: string, uploadedBy: 'client' | 'lawyer', meta: { person: string; type: string; title: string }, pdf: Buffer) {
  if (pdf.length > MAX_PDF) throw new CaseError('El documento pesa más de 10 MB.');
  if (pdf.subarray(0, 5).toString('latin1') !== '%PDF-') throw new CaseError('Solo se aceptan PDF.');
  if (!(DOC_TYPES as readonly string[]).includes(meta.type)) throw new CaseError('Elige el tipo de documento.');
  const person = meta.person.trim().slice(0, 40) || 'Tú';
  const title = (meta.title.trim().slice(0, 80) || meta.type).replace(/[\\/:*?"<>|]/g, '');
  let pages: number;
  try { pages = (await PDFDocument.load(pdf, { updateMetadata: false })).getPageCount(); } catch { throw new CaseError('El PDF está dañado.'); }
  const id = randomUUID();
  writeFileSync(docPath(id), encrypt(pdf, 'doc'), { mode: 0o600 });
  run('INSERT INTO documents (id, client_id, person, type, title_enc, pages, size, uploaded_by, created_at) VALUES (?,?,?,?,?,?,?,?,?)',
    id, clientId, person, meta.type, encrypt(title), pages, pdf.length, uploadedBy, Date.now());
  logAccess(uploadedBy === 'client' ? clientId : 'lawyer', uploadedBy, clientId, id, 'subió');
  return id;
}
export interface DocView { id: string; person: string; type: string; title: string; pages: number; size: number; uploaded_by: string; created_at: number }
export function listDocuments(clientId: string): DocView[] {
  return all<Record<string, unknown>>('SELECT * FROM documents WHERE client_id = ? ORDER BY created_at DESC', clientId).map((d) => ({
    id: d.id as string, person: d.person as string, type: d.type as string, title: decrypt(d.title_enc as string),
    pages: d.pages as number, size: d.size as number, uploaded_by: d.uploaded_by as string, created_at: d.created_at as number,
  }));
}
export function getDocumentMeta(id: string): (DocView & { client_id: string }) | null {
  const d = one<Record<string, unknown>>('SELECT * FROM documents WHERE id = ?', id);
  if (!d) return null;
  return { id, client_id: d.client_id as string, person: d.person as string, type: d.type as string, title: decrypt(d.title_enc as string),
    pages: d.pages as number, size: d.size as number, uploaded_by: d.uploaded_by as string, created_at: d.created_at as number };
}
export async function readDocument(id: string, actor: { id: string; role: 'client' | 'lawyer'; alias: string }, watermark: boolean): Promise<Buffer> {
  const meta = getDocumentMeta(id);
  if (!meta) throw new CaseError('No encontramos el documento.');
  if (actor.role === 'client' && meta.client_id !== actor.id) throw new CaseError('No encontramos el documento.');
  if (!existsSync(docPath(id))) throw new CaseError('No encontramos el documento.');
  const pdf = decryptBuffer(readFileSync(docPath(id), 'utf8'), 'doc');
  logAccess(actor.id, actor.role, meta.client_id, id, watermark ? 'descargó' : 'abrió');
  return watermark ? stamp(pdf, `${actor.alias} · ${new Date().toLocaleString('es-MX', { timeZone: AGENDA_TZ })} · Confidencial`) : pdf;
}
async function stamp(pdf: Buffer, text: string): Promise<Buffer> {
  const doc = await PDFDocument.load(pdf);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (const page of doc.getPages()) {
    const { width, height } = page.getSize();
    page.drawText(text, { x: width * 0.12, y: height * 0.3, size: 16, font, color: rgb(0.48, 0.13, 0.19), opacity: 0.22, rotate: degrees(35) });
    page.drawText(text, { x: 24, y: 14, size: 8, font, color: rgb(0.3, 0.3, 0.3), opacity: 0.8 });
  }
  return Buffer.from(await doc.save());
}
export function deleteDocument(id: string, clientId: string) {
  const meta = getDocumentMeta(id);
  if (!meta || meta.client_id !== clientId) throw new CaseError('No encontramos el documento.');
  run('DELETE FROM documents WHERE id = ?', id);
  if (existsSync(docPath(id))) unlinkSync(docPath(id));
  logAccess(clientId, 'client', clientId, id, 'borró');
}

// ---------- Registro de accesos
export function logAccess(actorId: string, role: string, clientId: string, documentId: string | null, action: string) {
  run('INSERT INTO access_log (actor_id, actor_role, client_id, document_id, action, at) VALUES (?,?,?,?,?,?)', actorId, role, clientId, documentId, action, Date.now());
}
export function accessLog(clientId: string, limit = 30) {
  return all<{ actor_role: string; document_id: string | null; action: string; at: number }>(
    'SELECT actor_role, document_id, action, at FROM access_log WHERE client_id = ? ORDER BY id DESC LIMIT ?', clientId, limit);
}

// ---------- Resumen de la consulta
export function saveSummary(appointmentId: string, body: string) {
  const text = body.trim().slice(0, 8000);
  if (text.length < 20) throw new CaseError('Escribe un resumen de al menos un par de líneas.');
  const a = getAppointment(appointmentId);
  if (!a || !['confirmada', 'terminada'].includes(a.status)) throw new CaseError('Solo se resumen consultas confirmadas.');
  tx(() => {
    run('INSERT INTO summaries (appointment_id, body_enc, updated_at) VALUES (?,?,?) ON CONFLICT(appointment_id) DO UPDATE SET body_enc = excluded.body_enc, updated_at = excluded.updated_at',
      appointmentId, encrypt(text), Date.now());
    run(`UPDATE appointments SET status = 'terminada' WHERE id = ?`, appointmentId);
  });
}
export function getSummary(appointmentId: string): string | null {
  const r = one<{ body_enc: string }>('SELECT body_enc FROM summaries WHERE appointment_id = ?', appointmentId);
  return r ? decrypt(r.body_enc) : null;
}

// ---------- Calificación (prueba social honesta: solo se muestra con datos reales suficientes)
export function rateAppointment(appointmentId: string, clientId: string, stars: number, comment: string) {
  const a = getAppointment(appointmentId);
  if (!a || a.client_id !== clientId) throw new CaseError('No encontramos esa consulta.');
  if (a.status !== 'terminada') throw new CaseError('Podrás calificar cuando recibas tu resumen.');
  if (!Number.isInteger(stars) || stars < 1 || stars > 5) throw new CaseError('Elige de 1 a 5 estrellas.');
  if (one('SELECT 1 FROM ratings WHERE appointment_id = ?', appointmentId)) throw new CaseError('Ya calificaste esta consulta. ¡Gracias!');
  run('INSERT INTO ratings (appointment_id, stars, comment_enc, created_at) VALUES (?,?,?,?)', appointmentId, stars, encryptOpt(comment.trim().slice(0, 500)), Date.now());
}
export function getRating(appointmentId: string): number | null {
  return one<{ stars: number }>('SELECT stars FROM ratings WHERE appointment_id = ?', appointmentId)?.stars ?? null;
}
export const MIN_RATINGS_TO_SHOW = 5;
export function ratingStats(): { done: number; ratings: number; average: number | null } {
  const done = one<{ n: number }>(`SELECT COUNT(*) AS n FROM appointments WHERE status = 'terminada'`)?.n ?? 0;
  const r = one<{ n: number; avg: number | null }>('SELECT COUNT(*) AS n, AVG(stars) AS avg FROM ratings') ?? { n: 0, avg: null };
  return { done, ratings: r.n, average: r.n >= MIN_RATINGS_TO_SHOW && r.avg !== null ? Math.round(r.avg * 10) / 10 : null };
}

// ---------- Vista de la abogada
export function clientLabel(clientId: string): { alias: string; state: string | null } {
  const u = one<{ alias: string; state: string | null }>('SELECT alias, state FROM users WHERE id = ?', clientId);
  return u ?? { alias: 'Cliente', state: null };
}
export function clientsWithActivity() {
  return all<{ id: string; alias: string; last: number }>(
    `SELECT u.id, u.alias, MAX(COALESCE(m.created_at, 0), COALESCE(a.created_at, 0)) AS last
     FROM users u LEFT JOIN messages m ON m.client_id = u.id LEFT JOIN appointments a ON a.client_id = u.id AND a.status <> 'cancelada'
     WHERE u.role = 'client' GROUP BY u.id HAVING last > 0 ORDER BY last DESC LIMIT 50`);
}

// Número completo de WhatsApp de una cita, solo para la abogada; queda en el registro de accesos.
export function appointmentPhone(appointmentId: string, lawyerId: string): string | null {
  const r = one<{ phone_enc: string | null; client_id: string }>('SELECT phone_enc, client_id FROM appointments WHERE id = ?', appointmentId);
  if (!r?.phone_enc) return null;
  logAccess(lawyerId, 'lawyer', r.client_id, null, 'vio el WhatsApp');
  return decryptOpt(r.phone_enc, 'phone');
}
