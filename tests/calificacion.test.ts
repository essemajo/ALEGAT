import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.AMPARA_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'ampara-calif-'));

const auth = await import('../lib/auth.ts');
const cases = await import('../lib/cases.ts');
const { run } = await import('../lib/db.ts');

test('calificación: solo tras el resumen, una vez, y el promedio no se muestra con pocas opiniones', () => {
  const u = auth.createClient('califica@prueba.mx', 'Sonora', { marketing: false });
  const slot = cases.availability().flatMap((d) => d.slots.filter((s) => s.free))[0].slot;
  const id = cases.createAppointment({ clientId: u.id, state: u.state, mode: 'video', slot, duration: 30, anonymous: true });
  run(`UPDATE appointments SET status = 'confirmada' WHERE id = ?`, id);
  assert.throws(() => cases.rateAppointment(id, u.id, 5, ''), /cuando recibas tu resumen/);
  cases.saveSummary(id, 'Revisamos tu contrato. Siguiente paso: mandar carta al arrendador.');
  assert.throws(() => cases.rateAppointment(id, 'otro', 5, ''), /No encontramos/);
  assert.throws(() => cases.rateAppointment(id, u.id, 7, ''), /1 a 5/);
  cases.rateAppointment(id, u.id, 5, 'Muy clara');
  assert.equal(cases.getRating(id), 5);
  assert.throws(() => cases.rateAppointment(id, u.id, 4, ''), /Ya calificaste/);
  const st = cases.ratingStats();
  assert.equal(st.ratings, 1);
  assert.equal(st.average, null); // con menos de 5 opiniones no se muestra promedio
});
