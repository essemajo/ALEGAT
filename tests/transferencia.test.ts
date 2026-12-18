import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.ALEGATO_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'alegato-trans-'));
Object.assign(process.env, { PAYMENTS_PROVIDER: 'transferencia', TRANSFER_CLABE: '012 180 00123456789 1', TRANSFER_BANK: 'BBVA', TRANSFER_HOLDER: 'Alegato' });

const auth = await import('../lib/auth.ts');
const cases = await import('../lib/cases.ts');
const { run, one } = await import('../lib/db.ts');

test('transferencia: promoción de $199, referencia, aviso, confirmación y mensaje al cliente', async () => {
  const u = auth.createClient('c5512121212@prueba.mx', 'Ciudad de México', { marketing: false });
  const slot = cases.availability()[2].slots.find((s) => s.free)!.slot;
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot, duration: 30, anonymous: true });
  await assert.rejects(cases.payAppointment(id, u.id, 'tarjeta'), /Elige una forma de pago/);
  const res = await cases.payAppointment(id, u.id, 'spei');
  assert.match(res.ref, /^ALG[A-Z2-9]{6}$/);
  assert.equal(cases.pendingPayment(id)!.amount_cents, 19900);
  cases.notifyTransfer(id, u.id);
  assert.equal(cases.transfersToConfirm().length, 1);
  await cases.confirmTransfer(res.ref, true);
  assert.equal(cases.getAppointment(id)!.status, 'confirmada');
  assert.match(cases.messages(u.id).at(-1)!.body, /Recibimos tu transferencia de 199 pesos/);
  await assert.rejects(cases.confirmTransfer(res.ref, true), /ya se había revisado/);
});

test('transferencia: si no llegó, el cliente puede volver a intentar; si nunca avisa, el horario se libera', async () => {
  const u = auth.createClient('c5534343434@prueba.mx', 'Ciudad de México', { marketing: false });
  const slot = cases.availability()[3].slots.find((s) => s.free)!.slot;
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'chat', slot, duration: 60, anonymous: true });
  const r1 = await cases.payAppointment(id, u.id, 'spei');
  assert.equal(cases.pendingPayment(id)!.amount_cents, 50000);
  cases.notifyTransfer(id, u.id);
  await cases.confirmTransfer(r1.ref, false);
  assert.equal(cases.getAppointment(id)!.status, 'pendiente_pago');
  assert.match(cases.messages(u.id).at(-1)!.body, /No encontramos tu transferencia/);
  const r2 = await cases.payAppointment(id, u.id, 'spei');
  assert.notEqual(r2.ref, r1.ref);
  // Pasan dos horas sin avisar: el pago vence y el horario queda libre.
  run('UPDATE payments SET created_at = ? WHERE provider_ref = ?', Date.now() - 2 * 3600_000, r2.ref);
  run('UPDATE appointments SET created_at = ? WHERE id = ?', Date.now() - 2 * 3600_000, id);
  assert.ok(!cases.takenSlots().has(slot));
  assert.equal(one<{ status: string }>('SELECT status FROM payments WHERE provider_ref = ?', r2.ref)!.status, 'fallido');
  assert.throws(() => cases.notifyTransfer(id, u.id), /venció/);
});

test('transferencia: no se puede pagar una consulta que empieza en menos de 3 horas', async () => {
  const u = auth.createClient('c5556565656@prueba.mx', 'Ciudad de México', { marketing: false });
  const pronto = cases.availability().flatMap((d) => d.slots).find((s) => s.free && Date.parse(s.slot.replace(' ', 'T') + ':00-06:00') - Date.now() < 3 * 3600_000);
  if (!pronto) return; // depende de la hora a la que corra la prueba
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'chat', slot: pronto.slot, duration: 30, anonymous: true });
  await assert.rejects(cases.payAppointment(id, u.id, 'spei'), /3 horas/);
});
