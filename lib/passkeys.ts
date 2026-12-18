import {
  generateAuthenticationOptions, generateRegistrationOptions, verifyAuthenticationResponse, verifyRegistrationResponse,
  type AuthenticationResponseJSON, type RegistrationResponseJSON,
} from '@simplewebauthn/server';
import { all, one, run } from './db.ts';
import { AuthError, type User } from './auth.ts';

// Huella o cara con «llaves de acceso» (WebAuthn / passkeys). El celular guarda la llave privada
// y solo la usa después de reconocer la huella o la cara; al servidor solo llega una firma.
export interface RP { id: string; origin: string; name: string }
type Transport = 'ble' | 'cable' | 'hybrid' | 'internal' | 'nfc' | 'smart-card' | 'usb';
interface Row { id: string; user_id: string; public_key: string; counter: number; transports: string | null; device: string | null; created_at: number; last_used: number | null }

const b64 = (u: Uint8Array) => Buffer.from(u).toString('base64url');
const unb64 = (s: string) => new Uint8Array(Buffer.from(s, 'base64url'));
const transportsOf = (r: Row) => (r.transports ? (JSON.parse(r.transports) as Transport[]) : undefined);

export function listPasskeys(userId: string) {
  return all<Row>('SELECT * FROM passkeys WHERE user_id = ? ORDER BY created_at', userId)
    .map((r) => ({ id: r.id, device: r.device, created_at: r.created_at, last_used: r.last_used }));
}
export function hasPasskey(userId: string): boolean {
  return !!one('SELECT 1 FROM passkeys WHERE user_id = ?', userId);
}
export function deletePasskey(userId: string, id: string) {
  run('DELETE FROM passkeys WHERE user_id = ? AND id = ?', userId, id);
}

export async function registrationOptions(user: User, rp: RP) {
  const existing = all<Row>('SELECT * FROM passkeys WHERE user_id = ?', user.id);
  return generateRegistrationOptions({
    rpName: rp.name, rpID: rp.id,
    userName: user.alias, userDisplayName: `${user.alias} · Alegato`, // nunca el correo ni el nombre real
    userID: new TextEncoder().encode(user.id),
    attestationType: 'none',
    excludeCredentials: existing.map((r) => ({ id: r.id, transports: transportsOf(r) })),
    authenticatorSelection: { residentKey: 'required', userVerification: 'required', authenticatorAttachment: 'platform' },
    timeout: 120_000,
  });
}

export async function finishRegistration(user: User, response: RegistrationResponseJSON, challenge: string, rp: RP, device: string) {
  let v;
  try {
    v = await verifyRegistrationResponse({ response, expectedChallenge: challenge, expectedOrigin: rp.origin, expectedRPID: rp.id, requireUserVerification: true });
  } catch (e) {
    console.error('passkey registro', e);
    throw new AuthError('No pudimos activar la huella o cara. Intenta de nuevo.');
  }
  if (!v.verified) throw new AuthError('No pudimos activar la huella o cara. Intenta de nuevo.');
  const c = v.registrationInfo.credential;
  run('INSERT OR REPLACE INTO passkeys (id, user_id, public_key, counter, transports, device, created_at) VALUES (?,?,?,?,?,?,?)',
    c.id, user.id, b64(c.publicKey), c.counter, c.transports ? JSON.stringify(c.transports) : null, device, Date.now());
}

// userId: para desbloquear (solo sus llaves). null: para entrar sin saber quién es (la llave lo dice).
export async function authenticationOptions(userId: string | null, rp: RP) {
  const rows = userId ? all<Row>('SELECT * FROM passkeys WHERE user_id = ?', userId) : [];
  if (userId && !rows.length) throw new AuthError('No tienes huella o cara activada en esta cuenta.');
  return generateAuthenticationOptions({
    rpID: rp.id, userVerification: 'required', timeout: 120_000,
    allowCredentials: rows.map((r) => ({ id: r.id, transports: transportsOf(r) })),
  });
}

export async function finishAuthentication(response: AuthenticationResponseJSON, challenge: string, rp: RP, expectedUserId: string | null): Promise<string> {
  const row = one<Row>('SELECT * FROM passkeys WHERE id = ?', response.id);
  if (!row || (expectedUserId && row.user_id !== expectedUserId)) throw new AuthError('Esa huella o cara no está registrada en esta cuenta.');
  let v;
  try {
    v = await verifyAuthenticationResponse({
      response, expectedChallenge: challenge, expectedOrigin: rp.origin, expectedRPID: rp.id, requireUserVerification: true,
      credential: { id: row.id, publicKey: unb64(row.public_key), counter: row.counter, transports: transportsOf(row) },
    });
  } catch (e) {
    console.error('passkey entrada', e);
    throw new AuthError('No se reconoció. Intenta de nuevo o usa tu PIN.');
  }
  if (!v.verified) throw new AuthError('No se reconoció. Intenta de nuevo o usa tu PIN.');
  run('UPDATE passkeys SET counter = ?, last_used = ? WHERE id = ?', v.authenticationInfo.newCounter, Date.now(), row.id);
  return row.user_id;
}
