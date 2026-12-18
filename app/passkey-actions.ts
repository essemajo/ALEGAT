'use server';
import { cookies, headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import type { AuthenticationResponseJSON, RegistrationResponseJSON } from '@simplewebauthn/server';
import { AuthError, createSession, readSession, unlockVerified } from '@/lib/auth.ts';
import { decrypt, encrypt } from '@/lib/crypto.ts';
import { authenticationOptions, deletePasskey, finishAuthentication, finishRegistration, registrationOptions, type RP } from '@/lib/passkeys.ts';
import { CLIENT_COOKIE, device, rawCookie, requireClient, setSessionCookie } from '@/lib/session.ts';

type Result<T = undefined> = { ok: true; data?: T } | { ok: false; error: string };
const CHALLENGE_COOKIE = 'alegato_w';

// El «dominio» de las llaves: el de la app. Las llaves solo funcionan en ese dominio.
async function rp(): Promise<RP> {
  let origin = process.env.APP_URL?.replace(/\/$/, '');
  if (!origin) {
    const h = await headers();
    origin = `${h.get('x-forwarded-proto') ?? 'http'}://${h.get('x-forwarded-host') ?? h.get('host')}`;
  }
  return { id: new URL(origin).hostname, origin, name: 'Alegato' };
}
async function saveChallenge(purpose: string, challenge: string) {
  const v = encrypt(JSON.stringify({ purpose, challenge, exp: Date.now() + 3 * 60_000 }), 'webauthn');
  (await cookies()).set(CHALLENGE_COOKIE, v, { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 180 });
}
async function takeChallenge(purpose: string): Promise<string> {
  const jar = await cookies();
  const v = jar.get(CHALLENGE_COOKIE)?.value;
  jar.delete(CHALLENGE_COOKIE); // se usa una sola vez
  try {
    const c = JSON.parse(decrypt(v ?? '', 'webauthn')) as { purpose: string; challenge: string; exp: number };
    if (c.purpose === purpose && c.exp > Date.now()) return c.challenge;
  } catch { /* vacía o alterada */ }
  throw new AuthError('Pasó mucho tiempo. Intenta de nuevo.');
}
async function wrap<T>(fn: () => Promise<T | void>): Promise<Result<T>> {
  try {
    const data = await fn();
    return { ok: true, data: data ?? undefined };
  } catch (e) {
    if (e instanceof AuthError) return { ok: false, error: e.message };
    console.error(e);
    return { ok: false, error: 'Algo falló de nuestro lado. Intenta de nuevo.' };
  }
}

// ---------- Activar
export async function pkRegisterStart() {
  return wrap(async () => {
    const { user } = await requireClient();
    const o = await registrationOptions(user, await rp());
    await saveChallenge('registro', o.challenge);
    return o;
  });
}
export async function pkRegisterFinish(response: RegistrationResponseJSON) {
  return wrap(async () => {
    const { user } = await requireClient();
    await finishRegistration(user, response, await takeChallenge('registro'), await rp(), await device());
    revalidatePath('/inicio');
  });
}

// ---------- Desbloquear la app (sesión bloqueada)
export async function pkUnlockStart() {
  return wrap(async () => {
    const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
    if (s.status !== 'locked' && s.status !== 'ok') throw new AuthError('Tu sesión terminó. Entra de nuevo.');
    const o = await authenticationOptions(s.user.id, await rp());
    await saveChallenge('desbloqueo', o.challenge);
    return o;
  });
}
export async function pkUnlockFinish(response: AuthenticationResponseJSON) {
  return wrap(async () => {
    const raw = await rawCookie(CLIENT_COOKIE);
    const s = readSession(raw, Date.now(), false);
    if (!raw || (s.status !== 'locked' && s.status !== 'ok')) throw new AuthError('Tu sesión terminó. Entra de nuevo.');
    await finishAuthentication(response, await takeChallenge('desbloqueo'), await rp(), s.user.id);
    unlockVerified(raw, s.user.id);
  });
}

// ---------- Entrar sin código (celular donde ya activó la huella o cara)
export async function pkLoginStart() {
  return wrap(async () => {
    const o = await authenticationOptions(null, await rp());
    await saveChallenge('entrada', o.challenge);
    return o;
  });
}
export async function pkLoginFinish(response: AuthenticationResponseJSON) {
  return wrap(async () => {
    const userId = await finishAuthentication(response, await takeChallenge('entrada'), await rp(), null);
    await setSessionCookie(CLIENT_COOKIE, createSession(userId, await device(), { mfaOk: true }));
  });
}

export async function pkDelete(f: FormData): Promise<void> {
  const { user } = await requireClient();
  deletePasskey(user.id, String(f.get('id') ?? ''));
  revalidatePath('/inicio');
}
