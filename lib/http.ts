import 'server-only';
import { readSession } from './auth.ts';
import { CLIENT_COOKIE, LAWYER_COOKIE } from './session.ts';
import type { NextRequest } from 'next/server';
import { originAllowed } from './origin.ts';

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
  return originAllowed(req.headers.get('origin'), [req.headers.get('x-forwarded-host'), req.headers.get('host'), req.nextUrl.host]);
}
