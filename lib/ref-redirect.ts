import { REF_COOKIE, REF_MAX_AGE, cleanRef } from './fuente.ts';

// Guarda de dónde viene la persona y la manda a la portada. Location relativa: funciona detrás de Railway.
export function refRedirect(ref: string | null, to = '/'): Response {
  const h = new Headers({ Location: to, 'Cache-Control': 'no-store' });
  const r = cleanRef(ref);
  if (r) h.append('Set-Cookie', `${REF_COOKIE}=${r}; Path=/; Max-Age=${REF_MAX_AGE}; HttpOnly; SameSite=Lax${process.env.NODE_ENV === 'production' ? '; Secure' : ''}`);
  return new Response(null, { status: 307, headers: h });
}
