// Alta de la abogada desde el navegador, una sola vez, sin terminal.
// Solo funciona si existe la variable SETUP_CODE y todavía no hay cuenta de abogada.
import { createHash, timingSafeEqual } from 'node:crypto';
import { one } from './db.ts';
import { AuthError, createLawyer, validEmail } from './auth.ts';
import { newTotpSecret } from './totp.ts';

export type SetupState = 'lista' | 'sin-codigo' | 'hecha';

export function setupState(): SetupState {
  if (one("SELECT 1 AS x FROM users WHERE role = 'lawyer'")) return 'hecha';
  return (process.env.SETUP_CODE ?? '').trim().length >= 12 ? 'lista' : 'sin-codigo';
}

// Freno contra intentos repetidos del código de alta.
const fails: number[] = [];
const WINDOW = 15 * 60_000, MAX = 8;

export function checkSetupCode(code: string, now = Date.now()) {
  while (fails.length && fails[0] < now - WINDOW) fails.shift();
  if (fails.length >= MAX) throw new AuthError('Demasiados intentos. Espera 15 minutos.');
  const want = createHash('sha256').update((process.env.SETUP_CODE ?? '').trim()).digest();
  const got = createHash('sha256').update(code.trim()).digest();
  if (!timingSafeEqual(want, got)) { fails.push(now); throw new AuthError('El código de alta no coincide.'); }
}

export function createFirstLawyer(input: { code: string; email: string; alias: string; password: string; repeat: string }): string {
  const st = setupState();
  if (st === 'hecha') throw new AuthError('La cuenta de la abogada ya existe.');
  if (st === 'sin-codigo') throw new AuthError('Falta configurar SETUP_CODE en el servidor.');
  checkSetupCode(input.code);
  const email = validEmail(input.email);
  if (!email) throw new AuthError('Escribe un correo válido.');
  const alias = input.alias.trim().slice(0, 80);
  if (alias.length < 3) throw new AuthError('Escribe el nombre como debe aparecer, por ejemplo «Lic. Ana Pérez».');
  if (input.password !== input.repeat) throw new AuthError('Las contraseñas no coinciden.');
  const secret = newTotpSecret();
  createLawyer(email, input.password, alias, secret);
  return secret;
}
