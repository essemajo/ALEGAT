import { createCipheriv, createHash, createDecipheriv, createHmac, hkdfSync, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

let master: Buffer | null = null;
function masterKey(): Buffer {
  if (master) return master;
  const raw = process.env.AMPARA_SECRET;
  if (!raw) throw new Error('Falta AMPARA_SECRET. Copia .env.example a .env.local y genera una clave.');
  // Acepta 32 bytes en base64 o una frase aleatoria larga (como la que genera Railway con ${{secret(64)}}).
  const b64 = /^[A-Za-z0-9+/]{43}=$/.test(raw.trim()) ? Buffer.from(raw.trim(), 'base64') : null;
  if (b64 && b64.length === 32) master = b64;
  else if (raw.length >= 40) master = createHash('sha256').update('ampara-master:' + raw, 'utf8').digest();
  else throw new Error('AMPARA_SECRET es muy corta: usa 32 bytes en base64 o al menos 40 caracteres aleatorios.');
  return master;
}
function subKey(purpose: string): Buffer {
  return Buffer.from(hkdfSync('sha256', masterKey(), Buffer.alloc(0), 'ampara:' + purpose, 32));
}

// Cifrado autenticado AES-256-GCM. Formato: v1.<iv>.<tag>.<datos> en base64url.
export function encrypt(data: string | Buffer, purpose = 'data'): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv('aes-256-gcm', subKey(purpose), iv);
  const ct = Buffer.concat([cipher.update(typeof data === 'string' ? Buffer.from(data, 'utf8') : data), cipher.final()]);
  return ['v1', iv.toString('base64url'), cipher.getAuthTag().toString('base64url'), ct.toString('base64url')].join('.');
}
export function decryptBuffer(box: string, purpose = 'data'): Buffer {
  const [v, iv, tag, ct] = box.split('.');
  if (v !== 'v1' || !iv || !tag || ct === undefined) throw new Error('Formato cifrado inválido');
  const d = createDecipheriv('aes-256-gcm', subKey(purpose), Buffer.from(iv, 'base64url'));
  d.setAuthTag(Buffer.from(tag, 'base64url'));
  return Buffer.concat([d.update(Buffer.from(ct, 'base64url')), d.final()]);
}
export function decrypt(box: string, purpose = 'data'): string {
  return decryptBuffer(box, purpose).toString('utf8');
}
export function encryptOpt(v: string | null | undefined, purpose = 'data'): string | null {
  return v ? encrypt(v, purpose) : null;
}
export function decryptOpt(v: string | null | undefined, purpose = 'data'): string | null {
  return v ? decrypt(v, purpose) : null;
}

// Huella para buscar sin guardar el dato en claro (teléfono, nombre de la otra parte).
export function blindIndex(value: string, purpose: string): string {
  return createHmac('sha256', subKey('index:' + purpose)).update(value).digest('base64url');
}
export function normalizeName(name: string): string {
  return name.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-zñ ]/g, ' ').replace(/\s+/g, ' ').trim();
}
export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function token(bytes = 32): string {
  return randomBytes(bytes).toString('base64url');
}
export function sha256(v: string): string {
  return createHmac('sha256', 'ampara-token').update(v).digest('base64url');
}

// Contraseñas y PIN: scrypt con sal.
export function hashSecret(secret: string): string {
  const salt = randomBytes(16);
  const h = scryptSync(secret, salt, 32, { N: 16384, r: 8, p: 1 });
  return 's1.' + salt.toString('base64url') + '.' + h.toString('base64url');
}
export function verifySecret(secret: string, stored: string): boolean {
  const [v, salt, h] = stored.split('.');
  if (v !== 's1' || !salt || !h) return false;
  const calc = scryptSync(secret, Buffer.from(salt, 'base64url'), 32, { N: 16384, r: 8, p: 1 });
  const expected = Buffer.from(h, 'base64url');
  return expected.length === calc.length && timingSafeEqual(calc, expected);
}
export function safeEqual(a: string, b: string): boolean {
  const x = Buffer.from(a), y = Buffer.from(b);
  return x.length === y.length && timingSafeEqual(x, y);
}
