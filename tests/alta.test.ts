import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

// Llave como la que genera Railway: texto aleatorio largo, no base64.
process.env.AMPARA_SECRET = 'Zk3pQ9vT2mXr8LwB4nYc7HsJ1dFa6GeK0uVo5RiPqWtEzNbMlCxS';
process.env.DATA_DIR = mkdtempSync(path.join(tmpdir(), 'ampara-alta-'));

const setup = await import('../lib/setup.ts');
const auth = await import('../lib/auth.ts');
const { encrypt, decrypt } = await import('../lib/crypto.ts');
const { totpAt } = await import('../lib/totp.ts');

test('llave secreta en texto largo funciona para cifrar', () => {
  assert.equal(decrypt(encrypt('hola')), 'hola');
});

test('alta de la abogada: requiere código, funciona una vez y deja entrar con 2 pasos', () => {
  delete process.env.SETUP_CODE;
  assert.equal(setup.setupState(), 'sin-codigo');
  process.env.SETUP_CODE = 'codigo-de-alta-123';
  assert.equal(setup.setupState(), 'lista');
  const base = { email: 'lic@ejemplo.mx', alias: 'Lic. Ana Pérez', password: 'una-clave-larga-1', repeat: 'una-clave-larga-1' };
  assert.throws(() => setup.createFirstLawyer({ ...base, code: 'otro' }), /no coincide/);
  assert.throws(() => setup.createFirstLawyer({ ...base, code: 'codigo-de-alta-123', repeat: 'x' }), /no coinciden/);
  const secret = setup.createFirstLawyer({ ...base, code: 'codigo-de-alta-123' });
  assert.equal(setup.setupState(), 'hecha');
  assert.throws(() => setup.createFirstLawyer({ ...base, code: 'codigo-de-alta-123' }), /ya existe/);
  const raw = auth.loginLawyer('lic@ejemplo.mx', 'una-clave-larga-1', null);
  auth.verifyLawyerMfa(raw, totpAt(secret, Date.now()));
});
