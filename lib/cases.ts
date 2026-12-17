import { randomUUID } from 'node:crypto';
import { readFileSync, writeFileSync, unlinkSync, existsSync } from 'node:fs';
import path from 'node:path';
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib';
import { all, dataDir, one, run, tx } from './db.ts';
import { blindIndex, decrypt, decryptBuffer, decryptOpt, encrypt, encryptOpt, normalizeName } from './crypto.ts';
import { DOC_TYPES, MODES, PRICES, STATES_SERVED, type Mode } from './config.ts';
import { buildDays, isBookable, labelSlot, slotToEpoch } from './schedule.ts';
import { payments, type Method } from './providers/payments.ts';

export class CaseError extends Error {}

const ACTIVE = "('pendiente_pago','confirmada','revision_conflicto')";
const HOLD_MS = 15 * 60_000;

// ---------- Agenda
function releaseExpiredHolds(now = Date.now()) {
  run(`UPDATE appointments SET status = 'cancelada' WHERE status = 'pendiente_pago' AND created_at < ?
       AND id NOT IN (SELECT appointment_id FROM payments WHERE status = 'pendiente')`, now - HOLD_MS);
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
export function priceFor(clientId: string, duration: number, method: Method | 'tarjeta' = 'tarjeta'): number {
  if (duration === 60) return PRICES.min60;
  return isFirstConsult(clientId) && method === 'tarjeta' ? PRICES.firstConsult : PRICES.min30;
}

export interface NewAppointment { clientId: string; state: string | null; mode: string; slot: string; duration: number; topic?: string; otherParty?: string; anonymous: boolean }

export function createAppointment(a: NewAppointment, now = Date.now()): string {
  if (!servesState(a.state)) throw new CaseError('Por ahora solo atendemos Ciudad de México y Estado de México.');
  if (!(MODES as readonly string[]).includes(a.mode)) throw new CaseError('Elige cómo quieres tu consulta.');
  if (a.duration !== 30 && a.duration !== 60) throw new CaseError('Elige 30 minutos o 1 hora.');
  const other = a.otherParty?.trim().slice(0, 120) || null;
  return tx(() => {
    if (!isBookable(a.slot, takenSlots(), now)) throw new CaseError('Ese horario ya no está disponible. Elige otro.');
    const id = randomUUID();
    run(`INSERT INTO appointments (id, client_id, mode, slot, duration, price_cents, anonymous, status, topic_enc, other_party_enc, other_party_index, created_at)
         VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
      id, a.clientId, a.mode, a.slot, a.duration, priceFor(a.clientId, a.duration), a.anonymous ? 1 : 0, 'pendiente_pago',
      encryptOpt(a.topic?.trim().slice(0, 500)), encryptOpt(other, 'party'), other ? blindIndex(normalizeName(other), 'party') : null, now);
    return id;
  });
}

export interface AppointmentView {
  id: string; client_id: string; mode: Mode; slot: string; label: string; duration: number; price_cents: number;
  anonymous: boolean; status: string; topic: string | null; startsAt: number;
}
function view(r: Record<string, unknown>): AppointmentView {
  return {
    id: r.id as string, client_id: r.client_id as string, mode: r.mode as Mode, slot: r.slot as string, label: labelSlot(r.slot as string),
    duration: r.duration as number, price_cents: r.price_cents as number, anonymous: !!r.anonymous, status: r.status as string,
    topic: decryptOpt(r.topic_enc as string | null), startsAt: slotToEpoch(r.slot as string),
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
export async function payAppointment(appointmentId: string, clientId: string, method: Method) {
  const a = getAppointment(appointmentId);
  if (!a || a.client_id !== clientId) throw new CaseError('No encontramos esa cita.');
  if (a.status !== 'pendiente_pago') throw new CaseError('Esta cita ya no está pendiente de pago.');
  if (!['tarjeta', 'oxxo', 'spei'].includes(method)) throw new CaseError('Elige una forma de pago.');
  const amount = priceFor(clientId, a.duration, method);
  const res = await payments().charge(amount, method, `Consulta ${labelSlot(a.slot)}`);
  tx(() => {
    run('UPDATE appointments SET price_cents = ? WHERE id = ?', amount, a.id);
    run('INSERT INTO payments (id, appointment_id, provider, provider_ref, amount_cents, method, status, created_at) VALUES (?,?,?,?,?,?,?,?)',
      randomUUID(), a.id, payments().name, res.ref, amount, method, res.status, Date.now());
    if (res.status === 'pagado') confirmAfterPayment(a.id);
  });
  return res;
}

// Al confirmarse el pago se revisa el conflicto de interés. Si hay coincidencia, la cita
// queda en revisión: al cliente no se le dice por qué, para no revelar quién es cliente de la abogada.
function confirmAfterPayment(appointmentId: string) {
  const r = one<{ other_party_index: string | null }>('SELECT other_party_index FROM appointments WHERE id = ?', appointmentId);
  const conflict = r?.other_party_index ? !!one('SELECT 1 FROM conflict_parties WHERE name_index = ?', r.other_party_index) : false;
  run('UPDATE appointments SET status = ? WHERE id = ?', conflict ? 'revision_conflicto' : 'confirmada', appointmentId);
}
export function markPendingPaid(appointmentId: string) {
  tx(() => {
    run(`UPDATE payments SET status = 'pagado' WHERE appointment_id = ? AND status = 'pendiente'`, appointmentId);
    confirmAfterPayment(appointmentId);
  });
}
export function pendingPayment(appointmentId: string) {
  return one<{ method: string; status: string; amount_cents: number }>('SELECT method, status, amount_cents FROM payments WHERE appointment_id = ? ORDER BY created_at DESC LIMIT 1', appointmentId);
}
export function addConflictParty(name: string) {
  run('INSERT OR IGNORE INTO conflict_parties (name_index, added_at) VALUES (?,?)', blindIndex(normalizeName(name), 'party'), Date.now());
}
export function resolveConflict(appointmentId: string, hasConflict: boolean) {
  const a = getAppointment(appointmentId);
  if (!a || a.status !== 'revision_conflicto') throw new CaseError('Esta cita no está en revisión.');
  if (!hasConflict) { run(`UPDATE appointments SET status = 'confirmada' WHERE id = ?`, a.id); return; }
  run(`UPDATE appointments SET status = 'cancelada' WHERE id = ?`, a.id);
  run(`UPDATE payments SET status = 'reembolsado' WHERE appointment_id = ? AND status = 'pagado'`, a.id);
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
  return watermark ? stamp(pdf, `${actor.alias} · ${new Date().toLocaleString('es-MX', { timeZone: 'America/Mexico_City' })} · Confidencial`) : pdf;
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
