import { AVISO_VERSION } from './privacy.ts';
import { randomInt, randomUUID } from 'node:crypto';
import { all, one, run, tx } from './db.ts';
import { blindIndex, decrypt, encrypt, hashSecret, normalizeEmail, sha256, token, verifySecret } from './crypto.ts';
import { SECURITY } from './config.ts';
import { codeEmail, mail } from './providers/mail.ts';
import { verifyTotp } from './totp.ts';

export type Role = 'client' | 'lawyer';
export interface User {
  id: string; role: Role; alias: string; state: string | null;
  pin_hash: string | null; pin_attempts: number; pin_locked_until: number;
}
export interface Session { token_hash: string; user_id: string; last_seen: number; locked: number; mfa_ok: number; device: string | null; created_at: number }

export class AuthError extends Error {}

// ---------- Código por correo
export function validEmail(raw: string): string | null {
  const e = normalizeEmail(raw);
  return e.length <= 254 && /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(e) ? e : null;
}

export async function requestOtp(rawEmail: string, now = Date.now()): Promise<void> {
  const email = validEmail(rawEmail);
  if (!email) throw new AuthError('Escribe un correo válido.');
  const idx = blindIndex(email, 'contact');
  const recent = one<{ n: number }>('SELECT COUNT(*) AS n FROM otps WHERE contact_index = ? AND created_at > ?', idx, now - 3600_000);
  if ((recent?.n ?? 0) >= SECURITY.otpMaxPerHour) throw new AuthError('Pediste varios códigos. Intenta de nuevo en una hora.');
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  run('UPDATE otps SET consumed = 1 WHERE contact_index = ? AND consumed = 0', idx);
  run('INSERT INTO otps (contact_index, code_hash, expires_at, created_at) VALUES (?,?,?,?)', idx, sha256(idx + ':' + code), now + SECURITY.otpTtlMs, now);
  try {
    await mail().send(codeEmail(email, code));
  } catch (e) {
    console.error('correo', e);
    throw new AuthError('No pudimos mandar el correo. Revisa que esté bien escrito e intenta de nuevo.');
  }
}

export function verifyOtp(rawEmail: string, code: string, now = Date.now()): string {
  const email = validEmail(rawEmail);
  if (!email) throw new AuthError('Escribe un correo válido.');
  const idx = blindIndex(email, 'contact');
  const otp = one<{ id: number; code_hash: string; expires_at: number; attempts: number }>(
    'SELECT id, code_hash, expires_at, attempts FROM otps WHERE contact_index = ? AND consumed = 0 ORDER BY id DESC LIMIT 1', idx);
  if (!otp || otp.expires_at < now) throw new AuthError('El código venció. Pide uno nuevo.');
  if (otp.attempts >= SECURITY.otpMaxAttempts) throw new AuthError('Demasiados intentos. Pide un código nuevo.');
  run('UPDATE otps SET attempts = attempts + 1 WHERE id = ?', otp.id);
  if (sha256(idx + ':' + code.trim()) !== otp.code_hash) throw new AuthError('El código no coincide.');
  run('UPDATE otps SET consumed = 1 WHERE id = ?', otp.id);
  return email;
}

// ---------- Clientes
function newAlias(): string {
  for (let i = 0; i < 50; i++) {
    const alias = 'Cliente ' + randomInt(1000, 10000);
    if (!one('SELECT 1 FROM users WHERE alias = ?', alias)) return alias;
  }
  return 'Cliente ' + randomUUID().slice(0, 6);
}

export function findClientByEmail(email: string): User | undefined {
  return one<User>('SELECT * FROM users WHERE contact_index = ? AND role = ?', blindIndex(normalizeEmail(email), 'contact'), 'client');
}

export function createClient(email: string, state: string, opts: { name?: string; marketing: boolean; source?: string | null }, now = Date.now()): User {
  return tx(() => {
    const id = randomUUID();
    const e = normalizeEmail(email);
    // El consentimiento expreso (datos sensibles y patrimoniales) se da en el registro y se confirma con el código del correo.
    run('INSERT INTO users (id, role, alias, state, contact_index, marketing, consent_at, consent_version, sensitive_consent_at, source, created_at) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
      id, 'client', newAlias(), state, blindIndex(e, 'contact'), opts.marketing ? 1 : 0, now, AVISO_VERSION, now, opts.source ?? null, now);
    const name = opts.name?.trim() || null;
    run('INSERT INTO identities (user_id, contact_enc, name_enc, name_index) VALUES (?,?,?,?)',
      id, encrypt(e, 'identity'), name ? encrypt(name, 'identity') : null, null);
    return one<User>('SELECT * FROM users WHERE id = ?', id)!;
  });
}

// Solo para el propio cliente (Mi cuenta) o cuando contrata y deja de ser anónimo.
export function readIdentity(userId: string): { email: string; name: string | null } | null {
  const r = one<{ contact_enc: string; name_enc: string | null }>('SELECT contact_enc, name_enc FROM identities WHERE user_id = ?', userId);
  return r ? { email: decrypt(r.contact_enc, 'identity'), name: r.name_enc ? decrypt(r.name_enc, 'identity') : null } : null;
}

// ---------- Sesiones
export function createSession(userId: string, device: string | null, opts: { mfaOk: boolean }, now = Date.now()): string {
  const raw = token();
  run('INSERT INTO sessions (token_hash, user_id, created_at, last_seen, expires_at, mfa_ok, device) VALUES (?,?,?,?,?,?,?)',
    sha256(raw), userId, now, now, now + SECURITY.sessionMaxMs, opts.mfaOk ? 1 : 0, device?.slice(0, 120) ?? null);
  return raw;
}

export type SessionState =
  | { status: 'none' }
  | { status: 'locked'; user: User; session: Session }
  | { status: 'needs_mfa'; user: User; session: Session }
  | { status: 'ok'; user: User; session: Session };

export function readSession(raw: string | undefined, now = Date.now(), touch = true): SessionState {
  if (!raw) return { status: 'none' };
  const h = sha256(raw);
  const s = one<Session & { expires_at: number }>('SELECT * FROM sessions WHERE token_hash = ?', h);
  if (!s || s.expires_at < now) { if (s) run('DELETE FROM sessions WHERE token_hash = ?', h); return { status: 'none' }; }
  const user = one<User>('SELECT * FROM users WHERE id = ?', s.user_id);
  if (!user) return { status: 'none' };
  const idle = now - s.last_seen;
  if (user.role === 'lawyer') {
    if (idle > SECURITY.lawyerIdleLogoutMs) { run('DELETE FROM sessions WHERE token_hash = ?', h); return { status: 'none' }; }
    if (!s.mfa_ok) return { status: 'needs_mfa', user, session: s };
  } else if (!s.locked && user.pin_hash && idle > SECURITY.clientIdleLockMs) {
    run('UPDATE sessions SET locked = 1 WHERE token_hash = ?', h);
    s.locked = 1;
  }
  if (s.locked) return { status: 'locked', user, session: s };
  if (touch) run('UPDATE sessions SET last_seen = ? WHERE token_hash = ?', now, h);
  return { status: 'ok', user, session: s };
}

export function lockSession(raw: string) {
  run('UPDATE sessions SET locked = 1 WHERE token_hash = ?', sha256(raw));
}
export function endSession(raw: string) {
  run('DELETE FROM sessions WHERE token_hash = ?', sha256(raw));
}
export function endOtherSessions(userId: string, keepRaw: string | null) {
  if (keepRaw) run('DELETE FROM sessions WHERE user_id = ? AND token_hash <> ?', userId, sha256(keepRaw));
  else run('DELETE FROM sessions WHERE user_id = ?', userId);
}
export function endSessionByHash(userId: string, tokenHash: string) {
  run('DELETE FROM sessions WHERE user_id = ? AND token_hash = ?', userId, tokenHash);
}
export function listSessions(userId: string) {
  return all<{ token_hash: string; device: string | null; last_seen: number }>(
    'SELECT token_hash, device, last_seen FROM sessions WHERE user_id = ? ORDER BY last_seen DESC', userId);
}

// ---------- PIN de la app
export function setPin(userId: string, pin: string) {
  if (!/^\d{4}$/.test(pin)) throw new AuthError('El PIN debe tener 4 números.');
  if (/^(\d)\1{3}$/.test(pin) || ['1234', '4321', '0123'].includes(pin)) throw new AuthError('Elige un PIN menos fácil de adivinar.');
  run('UPDATE users SET pin_hash = ?, pin_attempts = 0, pin_locked_until = 0 WHERE id = ?', hashSecret(pin), userId);
}

export function unlockWithPin(raw: string, pin: string, now = Date.now()): void {
  const h = sha256(raw);
  const s = one<Session>('SELECT * FROM sessions WHERE token_hash = ?', h);
  if (!s) throw new AuthError('Tu sesión terminó. Entra de nuevo.');
  const u = one<User>('SELECT * FROM users WHERE id = ?', s.user_id)!;
  if (!u.pin_hash) { run('UPDATE sessions SET locked = 0, last_seen = ? WHERE token_hash = ?', now, h); return; }
  if (u.pin_locked_until > now) {
    const min = Math.ceil((u.pin_locked_until - now) / 60_000);
    throw new AuthError(`Demasiados intentos. Espera ${min} min.`);
  }
  if (!verifySecret(pin, u.pin_hash)) {
    const attempts = u.pin_attempts + 1;
    if (attempts >= SECURITY.pinMaxAttempts) {
      run('UPDATE users SET pin_attempts = 0, pin_locked_until = ? WHERE id = ?', now + SECURITY.pinLockMs, u.id);
      throw new AuthError('Demasiados intentos. La app queda bloqueada 15 minutos.');
    }
    run('UPDATE users SET pin_attempts = ? WHERE id = ?', attempts, u.id);
    throw new AuthError(`PIN incorrecto. Te quedan ${SECURITY.pinMaxAttempts - attempts} intentos.`);
  }
  run('UPDATE users SET pin_attempts = 0 WHERE id = ?', u.id);
  run('UPDATE sessions SET locked = 0, last_seen = ? WHERE token_hash = ?', now, h);
}

// ---------- Abogada: contraseña + verificación en dos pasos
export function loginLawyer(email: string, password: string, device: string | null): string {
  const u = one<User & { password_hash: string | null }>('SELECT * FROM users WHERE email = ? AND role = ?', email.trim().toLowerCase(), 'lawyer');
  // Mismo mensaje y mismo costo de cálculo exista o no la cuenta.
  const ok = verifySecret(password, u?.password_hash ?? 's1.AAAAAAAAAAAAAAAAAAAAAA.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
  if (!u || !ok) throw new AuthError('Correo o contraseña incorrectos.');
  return createSession(u.id, device, { mfaOk: false });
}

export function verifyLawyerMfa(raw: string, code: string): void {
  const h = sha256(raw);
  const s = one<Session>('SELECT * FROM sessions WHERE token_hash = ?', h);
  if (!s) throw new AuthError('Tu sesión terminó. Entra de nuevo.');
  const u = one<{ totp_secret_enc: string | null }>('SELECT totp_secret_enc FROM users WHERE id = ?', s.user_id);
  if (!u?.totp_secret_enc || !verifyTotp(decrypt(u.totp_secret_enc, 'totp'), code.trim())) throw new AuthError('El código no coincide.');
  run('UPDATE sessions SET mfa_ok = 1, last_seen = ? WHERE token_hash = ?', Date.now(), h);
}

export function createLawyer(email: string, password: string, alias: string, totpSecret: string): string {
  if (password.length < 12) throw new AuthError('La contraseña debe tener al menos 12 caracteres.');
  const id = randomUUID();
  run('INSERT INTO users (id, role, alias, email, password_hash, totp_secret_enc, created_at) VALUES (?,?,?,?,?,?,?)',
    id, 'lawyer', alias, email.trim().toLowerCase(), hashSecret(password), encrypt(totpSecret, 'totp'), Date.now());
  return id;
}

// Desbloqueo con huella o cara: la verificación ya la hizo lib/passkeys.ts.
export function unlockVerified(raw: string, userId: string, now = Date.now()) {
  const h = sha256(raw);
  const s = one<Session>('SELECT * FROM sessions WHERE token_hash = ? AND user_id = ?', h, userId);
  if (!s) throw new AuthError('Tu sesión terminó. Entra de nuevo.');
  run('UPDATE users SET pin_attempts = 0, pin_locked_until = 0 WHERE id = ?', userId);
  run('UPDATE sessions SET locked = 0, last_seen = ? WHERE token_hash = ?', now, h);
}
