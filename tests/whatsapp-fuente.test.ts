import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.AMPARA_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'ampara-wa-'));

const auth = await import('../lib/auth.ts');
const cases = await import('../lib/cases.ts');
const fuente = await import('../lib/fuente.ts');
const { one, run, all } = await import('../lib/db.ts');
const { refRedirect } = await import('../lib/ref-redirect.ts');

const libres = () => cases.availability().flatMap((d) => d.slots.filter((s) => s.free)).map((s) => s.slot);

test('celular de México: acepta formatos comunes y rechaza lo demás', () => {
  assert.equal(cases.normalizePhoneMx('662 123 4567'), '6621234567');
  assert.equal(cases.normalizePhoneMx('+52 (662) 123-4567'), '6621234567');
  assert.equal(cases.normalizePhoneMx('5216621234567'), '6621234567');
  assert.equal(cases.normalizePhoneMx('12345'), null);
  assert.equal(cases.normalizePhoneMx('0621234567'), null);
  assert.equal(cases.normalizePhoneMx(''), null);
});

test('consulta por WhatsApp: pide número, lo guarda cifrado y solo muestra los últimos 4 dígitos', () => {
  const u = auth.createClient('wa@prueba.mx', 'Sonora', { marketing: false });
  const [s1, s2] = libres();
  assert.throws(() => cases.createAppointment({ clientId: u.id, state: u.state, mode: 'whatsapp', slot: s1, duration: 30, anonymous: true }), /WhatsApp a 10 dígitos/);
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'whatsapp', slot: s1, duration: 30, anonymous: true, phone: '662 123 4567', companion: true });
  const raw = one<{ phone_enc: string }>('SELECT phone_enc FROM appointments WHERE id = ?', id)!;
  assert.ok(raw.phone_enc && !raw.phone_enc.includes('6621234567'), 'el número no se guarda en claro');
  const a = cases.getAppointment(id)!;
  assert.equal(a.phoneEnd, '4567');
  assert.equal(a.companion, true);
  assert.equal(cases.appointmentPhone(id, 'abogada'), '6621234567');
  assert.ok(all<{ action: string }>('SELECT action FROM access_log WHERE client_id = ?', u.id).some((r) => r.action === 'vio el WhatsApp'));
  // En otras modalidades no se guarda número aunque lo manden.
  const id2 = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot: s2, duration: 30, anonymous: true, phone: '6621234567' });
  assert.equal(cases.getAppointment(id2)!.phoneEnd, null);
  assert.equal(cases.getAppointment(id2)!.companion, false);
});

test('origen: etiquetas limpias, cookie segura y conteo de registros y pagos', () => {
  assert.equal(fuente.cleanRef('Instagram'), 'instagram');
  assert.equal(fuente.cleanRef('volante-hermosillo'), 'volante-hermosillo');
  assert.equal(fuente.cleanRef('<script>'), null);
  assert.equal(fuente.cleanRef('a'.repeat(30)), null);
  const r = refRedirect('instagram-199');
  assert.equal(r.status, 307);
  assert.equal(r.headers.get('location'), '/');
  assert.match(r.headers.get('set-cookie') ?? '', /^ampara_ref=instagram-199; Path=\/; Max-Age=\d+; HttpOnly; SameSite=Lax/);
  assert.equal(refRedirect('mal valor!').headers.get('set-cookie'), null);

  const a = auth.createClient('ig1@prueba.mx', 'Sonora', { marketing: false, source: 'instagram' });
  auth.createClient('ig2@prueba.mx', 'Sonora', { marketing: false, source: 'instagram' });
  const slot = libres()[0];
  const id = cases.createAppointment({ clientId: a.id, state: a.state, mode: 'video', slot, duration: 30, anonymous: true });
  run(`UPDATE appointments SET status = 'confirmada' WHERE id = ?`, id);
  const ig = fuente.sourceStats().find((x) => x.source === 'instagram')!;
  assert.equal(ig.registros, 2);
  assert.equal(ig.pagadas, 1);
  assert.equal(ig.label, 'Instagram (link de la bio)');
  assert.ok(fuente.sourceStats().some((x) => x.source === 'directo'));
});

test('agenda: no ofrece días de descanso oficiales ni los días libres de la abogada', async () => {
  const sch = await import('../lib/schedule.ts');
  assert.deepEqual(sch.officialHolidays(2027), ['2027-01-01', '2027-02-01', '2027-03-15', '2027-05-01', '2027-09-16', '2027-11-15', '2027-12-25']);
  assert.ok(sch.officialHolidays(2030).includes('2030-10-01'));
  assert.ok(sch.isDayOff('2026-12-25', new Set()));
  assert.ok(!sch.isDayOff('2026-12-24', new Set()));
  const extra = sch.extraDaysOff('2026-12-24, 2027-04-01..2027-04-03, mal');
  assert.deepEqual([...extra], ['2026-12-24', '2027-04-01', '2027-04-02', '2027-04-03']);
  // Desde el 21 de dic de 2026 (lunes, 8 a.m. de Sonora): ni el 25 de dic ni el 1 de ene aparecen.
  const days = sch.buildDays(new Set(), Date.parse('2026-12-21T15:00:00Z')).map((d) => d.date);
  assert.ok(!days.includes('2026-12-25') && !days.includes('2027-01-01'));
  assert.equal(days.length, 10);
});
