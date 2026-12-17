import 'server-only';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { readSession, type User } from './auth.ts';
import { decrypt, encrypt } from './crypto.ts';

// Dos cookies separadas: así la abogada y un cliente nunca comparten sesión en el mismo navegador.
export const CLIENT_COOKIE = 'alegato_c';
export const LAWYER_COOKIE = 'alegato_a';
const PENDING_COOKIE = 'alegato_p';

const base = { httpOnly: true, sameSite: 'strict' as const, secure: process.env.NODE_ENV === 'production', path: '/' };

export async function setSessionCookie(name: string, raw: string) {
  (await cookies()).set(name, raw, { ...base, maxAge: 30 * 24 * 3600 });
}
export async function clearCookie(name: string) {
  (await cookies()).delete(name);
}
export async function rawCookie(name: string) {
  return (await cookies()).get(name)?.value;
}
export async function device(): Promise<string> {
  const ua = (await headers()).get('user-agent') || '';
  const os = /iPhone|iPad/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Mac/.test(ua) ? 'Mac' : /Windows/.test(ua) ? 'Windows' : 'Otro';
  const br = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : /Firefox\//.test(ua) ? 'Firefox' : 'Navegador';
  return `${os} · ${br}`;
}

export async function requireClient(): Promise<{ user: User; raw: string }> {
  const raw = await rawCookie(CLIENT_COOKIE);
  const s = readSession(raw);
  if (s.status === 'none' || s.user.role !== 'client') redirect('/entrar');
  if (s.status === 'locked') redirect('/bloqueo');
  if (!s.user.pin_hash) redirect('/pin');
  return { user: s.user, raw: raw! };
}
export async function requireLawyer(): Promise<{ user: User; raw: string }> {
  const raw = await rawCookie(LAWYER_COOKIE);
  const s = readSession(raw);
  if (s.status === 'none' || s.user.role !== 'lawyer') redirect('/panel/entrar');
  if (s.status === 'needs_mfa') redirect('/panel/verificar');
  return { user: s.user, raw: raw! };
}

// Registro o entrada a medias: el celular viaja cifrado en una cookie que dura 10 minutos.
export interface Pending { phone: string; state?: string; marketing?: boolean; name?: string; exp: number }
export async function setPending(p: Omit<Pending, 'exp'>) {
  const v = encrypt(JSON.stringify({ ...p, exp: Date.now() + 10 * 60_000 }), 'pending');
  (await cookies()).set(PENDING_COOKIE, v, { ...base, maxAge: 600 });
}
export async function readPending(): Promise<Pending | null> {
  const v = await rawCookie(PENDING_COOKIE);
  if (!v) return null;
  try {
    const p = JSON.parse(decrypt(v, 'pending')) as Pending;
    return p.exp > Date.now() ? p : null;
  } catch { return null; }
}
export async function clearPending() { await clearCookie(PENDING_COOKIE); }
