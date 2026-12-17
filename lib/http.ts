import 'server-only';
import { readSession } from './auth.ts';
import { CLIENT_COOKIE, LAWYER_COOKIE } from './session.ts';
import type { NextRequest } from 'next/server';

// Para las rutas de archivos: identifica a quien pide y rechaza peticiones de otros sitios.
export function actorFrom(req: NextRequest) {
  const c = readSession(req.cookies.get(CLIENT_COOKIE)?.value);
  const l = readSession(req.cookies.get(LAWYER_COOKIE)?.value);
  return {
    client: c.status === 'ok' && c.user.role === 'client' ? c.user : null,
    lawyer: l.status === 'ok' && l.user.role === 'lawyer' ? l.user : null,
  };
}
export function sameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get('origin');
  return !!origin && origin === req.nextUrl.origin;
}
