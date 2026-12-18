import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

process.env.AMPARA_SECRET = randomBytes(32).toString('base64');
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'ampara-priv-'));

const auth = await import('../lib/auth.ts');
const priv = await import('../lib/privacy.ts');
const { one, run } = await import('../lib/db.ts');

test('registro guarda consentimiento expreso con fecha y versión del aviso', () => {
  const u = auth.createClient('p@ejemplo.mx', 'Ciudad de México', { marketing: false });
  const r = one<{ consent_version: string; sensitive_consent_at: number }>('SELECT consent_version, sensitive_consent_at FROM users WHERE id = ?', u.id)!;
  assert.equal(r.consent_version, priv.AVISO_VERSION);
  assert.ok(r.sensitive_consent_at > 0);
  assert.equal(priv.needsConsent(u.id), false);
});

test('si cambia el aviso se pide aceptar de nuevo; promociones se pueden quitar', () => {
  const u = auth.createClient('q@ejemplo.mx', 'Ciudad de México', { marketing: true });
  run('UPDATE users SET consent_version = ? WHERE id = ?', '2000-01-01', u.id);
  assert.equal(priv.needsConsent(u.id), true);
  priv.recordConsent(u.id);
  assert.equal(priv.needsConsent(u.id), false);
  priv.setMarketing(u.id, false);
  assert.equal(one<{ marketing: number }>('SELECT marketing FROM users WHERE id = ?', u.id)!.marketing, 0);
});

test('aviso marca los datos del responsable que faltan', () => {
  delete process.env.AVISO_RESPONSABLE;
  assert.ok(priv.aviso().faltan.includes('AVISO_RESPONSABLE'));
  process.env.AVISO_RESPONSABLE = 'Lic. Ana Pérez'; process.env.AVISO_DOMICILIO = 'Calle 1, CDMX'; process.env.AVISO_CORREO = 'privacidad@ejemplo.mx';
  assert.deepEqual(priv.aviso().faltan, []);
});
