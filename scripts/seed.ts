// Prepara la app la primera vez: crea la llave secreta (si falta) y la cuenta de la abogada.
// Uso: npm run seed -- correo@ejemplo.com "Lic. Nombre Apellido"
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import { createInterface } from 'node:readline/promises';

const envFile = '.env.local';
let env = existsSync(envFile) ? readFileSync(envFile, 'utf8') : '';
if (!/^ALEGATO_SECRET=/m.test(env)) {
  env += `${env && !env.endsWith('\n') ? '\n' : ''}ALEGATO_SECRET=${randomBytes(32).toString('base64')}\nDATA_DIR=./data\nMAIL_PROVIDER=prueba\nPAYMENTS_PROVIDER=prueba\nVIDEO_PROVIDER=prueba\n`;
  writeFileSync(envFile, env, { mode: 0o600 });
  console.log('Creé .env.local con una llave secreta nueva. GUÁRDALA en un lugar seguro: sin ella no se pueden leer los datos.');
}
for (const line of env.split('\n')) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
}

const { one } = await import('../lib/db.ts');
const { createLawyer } = await import('../lib/auth.ts');
const { newTotpSecret, otpauthUrl } = await import('../lib/totp.ts');

if (one("SELECT 1 FROM users WHERE role = 'lawyer'")) {
  console.log('La cuenta de la abogada ya existe. No hice nada más.');
  process.exit(0);
}
const [email, alias] = process.argv.slice(2);
if (!email || !alias) { console.log('Uso: npm run seed -- correo@ejemplo.com "Lic. Nombre Apellido"'); process.exit(1); }
const rl = createInterface({ input: process.stdin, output: process.stdout });
const password = process.env.LAWYER_PASSWORD || await rl.question('Contraseña para la abogada (mínimo 12 caracteres): ');
rl.close();
const secret = newTotpSecret();
createLawyer(email, password, alias, secret);
console.log('\nCuenta creada. En la app de autenticación de la abogada (Google Authenticator, Authy…) agrega:');
console.log('  Clave: ' + secret);
console.log('  o este enlace: ' + otpauthUrl(secret, email));
console.log('Esta clave no se vuelve a mostrar.');
