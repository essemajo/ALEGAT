import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.ALEGATO_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'alegato-test-'));

const crypto = await import('../lib/crypto.ts');
const totp = await import('../lib/totp.ts');
const auth = await import('../lib/auth.ts');
const cases = await import('../lib/cases.ts');
const { one, all } = await import('../lib/db.ts');
const { buildDays } = await import('../lib/schedule.ts');
const { PDFDocument } = await import('pdf-lib');

test('cifrado: ida y vuelta, y detecta alteraciones', () => {
  const box = crypto.encrypt('Mi esposo no paga la pensión');
  assert.notEqual(box.includes('pensión'), true);
  assert.equal(crypto.decrypt(box), 'Mi esposo no paga la pensión');
  const parts = box.split('.'); parts[3] = parts[3].slice(0, -2) + (parts[3].endsWith('A') ? 'BB' : 'AA');
  assert.throws(() => crypto.decrypt(parts.join('.')));
  assert.throws(() => crypto.decrypt(box, 'otro-proposito'));
});

test('contraseñas y PIN con scrypt', () => {
  const h = crypto.hashSecret('4829');
  assert.ok(crypto.verifySecret('4829', h));
  assert.ok(!crypto.verifySecret('4828', h));
});

test('TOTP conocido (RFC 6238, SHA-1)', () => {
  const secret = totp.base32Encode(Buffer.from('12345678901234567890'));
  assert.equal(totp.totpAt(secret, 59_000, 30, 8).slice(-6), '287082');
  assert.ok(totp.verifyTotp(secret, totp.totpAt(secret, Date.now())));
});

test('registro por correo: código, intentos y límite por hora', async () => {
  await assert.rejects(auth.requestOtp('no-es-correo'), /correo válido/);
  await auth.requestOtp('  C5512345678@Prueba.MX ');
  const mailRow = one<{ body: string; to_hint: string }>('SELECT body, to_hint FROM test_outbox ORDER BY id DESC LIMIT 1')!;
  assert.equal(mailRow.to_hint, 'c•••@prueba.mx');
  const code = mailRow.body.match(/\d{6}/)![0];
  assert.throws(() => auth.verifyOtp('c5512345678@prueba.mx', code === '000000' ? '111111' : '000000'), /no coincide/);
  assert.equal(auth.verifyOtp('c5512345678@prueba.mx', code), 'c5512345678@prueba.mx');
  assert.throws(() => auth.verifyOtp('c5512345678@prueba.mx', code), /venció/);
  await auth.requestOtp('c5512345678@prueba.mx');
  await auth.requestOtp('c5512345678@prueba.mx');
  await assert.rejects(auth.requestOtp('c5512345678@prueba.mx'), /una hora/);
});

test('identidad separada: el correo no se guarda en claro', () => {
  const u = auth.createClient('c5511112222@prueba.mx', 'Ciudad de México', { marketing: false, name: 'Laura Pérez' });
  assert.match(u.alias, /^Cliente \d{4}$/);
  const raw = JSON.stringify(all('SELECT * FROM users')) + JSON.stringify(all('SELECT * FROM identities'));
  assert.ok(!raw.includes('5511112222'));
  assert.ok(!raw.includes('Laura'));
  assert.deepEqual(auth.readIdentity(u.id), { email: 'c5511112222@prueba.mx', name: 'Laura Pérez' });
  assert.equal(auth.findClientByEmail('c5511112222@prueba.mx')?.id, u.id);
});

test('PIN: bloquea tras inactividad y tras 5 intentos fallidos', () => {
  const u = auth.createClient('c5533334444@prueba.mx', 'Ciudad de México', { marketing: false });
  auth.setPin(u.id, '4829');
  assert.throws(() => auth.setPin(u.id, '1111'));
  const t0 = Date.now();
  const raw = auth.createSession(u.id, 'prueba', { mfaOk: true }, t0);
  assert.equal(auth.readSession(raw, t0 + 1000).status, 'ok');
  assert.equal(auth.readSession(raw, t0 + 7 * 60_000).status, 'locked');
  for (let i = 0; i < 4; i++) assert.throws(() => auth.unlockWithPin(raw, '0000'), /incorrecto/);
  assert.throws(() => auth.unlockWithPin(raw, '0000'), /15 minutos/);
  assert.throws(() => auth.unlockWithPin(raw, '4829'), /Espera/);
});

test('abogada: contraseña y luego código de dos pasos; sesión expira a los 5 min', () => {
  const secret = totp.newTotpSecret();
  auth.createLawyer('ana@ejemplo.mx', 'una-contraseña-larga', 'Lic. Ana Martínez', secret);
  assert.throws(() => auth.loginLawyer('ana@ejemplo.mx', 'mala', null), /incorrectos/);
  const raw = auth.loginLawyer('ANA@ejemplo.mx', 'una-contraseña-larga', null);
  assert.equal(auth.readSession(raw).status, 'needs_mfa');
  assert.throws(() => auth.verifyLawyerMfa(raw, '000000'));
  auth.verifyLawyerMfa(raw, totp.totpAt(secret, Date.now()));
  assert.equal(auth.readSession(raw).status, 'ok');
  assert.equal(auth.readSession(raw, Date.now() + 6 * 60_000).status, 'none');
});

test('agenda: respeta cupo diario y no permite doble reserva', () => {
  const now = Date.parse('2026-12-14T08:00:00-06:00'); // lunes
  const days = buildDays(new Set(), now);
  assert.ok(days.every((d) => ![0, 6].includes(new Date(d.date + 'T12:00:00Z').getUTCDay())));
  const monday = days[0];
  const taken = new Set(monday.slots.slice(0, 6).map((s) => s.slot));
  assert.ok(buildDays(taken, now)[0].slots.every((s) => !s.free));
});

test('cita, promoción solo con tarjeta, y revisión de conflicto de interés', async () => {
  const u = auth.createClient('c5555556666@prueba.mx', 'Estado de México', { marketing: false });
  const slot = cases.availability()[1].slots.find((s) => s.free)!.slot;
  assert.throws(() => cases.createAppointment({ clientId: u.id, state: 'Jalisco', mode: 'video', slot, duration: 30, anonymous: true }), /solo atendemos/);
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot, duration: 30, anonymous: true, otherParty: 'José  López' });
  assert.throws(() => cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot, duration: 30, anonymous: true }), /ya no está disponible/);
  cases.addConflictParty('jose lopez');
  const res = await cases.payAppointment(id, u.id, 'tarjeta');
  assert.equal(res.status, 'pagado');
  const a = cases.getAppointment(id)!;
  assert.equal(a.price_cents, 19900);
  assert.equal(a.status, 'revision_conflicto');
  await cases.resolveConflict(id, true);
  assert.equal(cases.getAppointment(id)!.status, 'cancelada');
  assert.equal(cases.pendingPayment(id)!.status, 'reembolsado');

  const slot2 = cases.availability()[2].slots.find((s) => s.free)!.slot;
  const id2 = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'chat', slot: slot2, duration: 30, anonymous: true });
  const r2 = await cases.payAppointment(id2, u.id, 'oxxo');
  assert.equal(r2.status, 'pendiente');
  assert.equal(cases.getAppointment(id2)!.price_cents, 30000);
  await cases.markPendingPaid(id2);
  assert.equal(cases.getAppointment(id2)!.status, 'confirmada');
});

test('documentos: se guardan cifrados, el cliente solo ve los suyos, y la descarga lleva marca de agua y queda registrada', async () => {
  const owner = auth.createClient('c5577778888@prueba.mx', 'Ciudad de México', { marketing: false });
  const other = auth.createClient('c5599990000@prueba.mx', 'Ciudad de México', { marketing: false });
  const pdf = await PDFDocument.create(); pdf.addPage(); pdf.addPage();
  const bytes = Buffer.from(await pdf.save());
  await assert.rejects(cases.saveDocument(owner.id, 'client', { person: 'Tú', type: 'Actas', title: 'x' }, Buffer.from('hola')), /Solo se aceptan PDF/);
  const id = await cases.saveDocument(owner.id, 'client', { person: 'Tú y cónyuge', type: 'Actas', title: 'Acta de matrimonio' }, bytes);
  const { readFileSync } = await import('node:fs');
  assert.ok(!readFileSync(path.join(process.env.DATA_DIR!, 'docs', id + '.bin')).includes(Buffer.from('%PDF')));
  assert.equal(cases.listDocuments(owner.id)[0].pages, 2);
  await assert.rejects(cases.readDocument(id, { id: other.id, role: 'client', alias: other.alias }, false), /No encontramos/);
  const stamped = await cases.readDocument(id, { id: 'lawyer-1', role: 'lawyer', alias: 'Lic. Ana Martínez' }, true);
  assert.ok(stamped.length > bytes.length);
  assert.deepEqual(cases.accessLog(owner.id).map((l) => l.action), ['descargó', 'subió']);
});

test('mensajes cifrados en la base', () => {
  const u = auth.createClient('c5512121212@prueba.mx', 'Ciudad de México', { marketing: false });
  cases.sendMessage(u.id, 'client', 'Hola, tengo una duda sobre la custodia');
  assert.ok(!JSON.stringify(all('SELECT * FROM messages')).includes('custodia'));
  assert.equal(cases.messages(u.id)[0].body, 'Hola, tengo una duda sobre la custodia');
});
