// ¿La petición viene de nuestra propia página? Se compara el host del encabezado Origin
// (el navegador no deja falsificarlo) con el host público. Detrás de Railway u otro proxy,
// el servidor ve http:// y un host interno, por eso se usan x-forwarded-host y APP_URL.
export function originAllowed(origin: string | null, hosts: (string | null | undefined)[], appUrl = process.env.APP_URL): boolean {
  if (!origin) return false;
  let host: string;
  try { host = new URL(origin).host.toLowerCase(); } catch { return false; }
  const ok = new Set(hosts.flatMap((h) => (h ? h.split(',').map((x) => x.trim().toLowerCase()) : [])));
  if (appUrl) try { ok.add(new URL(appUrl).host.toLowerCase()); } catch { /* APP_URL mal escrita: se ignora */ }
  return ok.has(host);
}
