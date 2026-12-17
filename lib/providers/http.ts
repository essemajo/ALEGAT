// Utilidades para hablar con los proveedores sin instalar sus librerías.
export class ProviderError extends Error {}

// Convierte { a: { b: 1 }, c: [x] } en a[b]=1&c[0]=x (formato que pide Stripe).
export function formEncode(obj: Record<string, unknown>, prefix = '', out = new URLSearchParams()): URLSearchParams {
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === null) continue;
    const key = prefix ? `${prefix}[${k}]` : k;
    if (Array.isArray(v)) v.forEach((x, i) => (typeof x === 'object' ? formEncode(x as Record<string, unknown>, `${key}[${i}]`, out) : out.append(`${key}[${i}]`, String(x))));
    else if (typeof v === 'object') formEncode(v as Record<string, unknown>, key, out);
    else out.append(key, String(v));
  }
  return out;
}

export function need(name: string): string {
  const v = process.env[name];
  if (!v) throw new ProviderError(`Falta la variable ${name} en la configuración.`);
  return v;
}

export async function callJson<T>(url: string, init: RequestInit, label: string): Promise<T> {
  const res = await fetch(url, { ...init, signal: AbortSignal.timeout(15_000) });
  const text = await res.text();
  let body: unknown = null;
  try { body = JSON.parse(text); } catch { /* respuesta no JSON */ }
  if (!res.ok) {
    const b = body as { error?: { message?: string } | string; message?: string; info?: string } | null;
    const detail = [typeof b?.error === 'object' ? b.error.message : b?.error, b?.message, b?.info].filter(Boolean).join(' · ');
    throw new ProviderError(`${label} respondió ${res.status}${detail ? ': ' + detail : ''}`);
  }
  return body as T;
}
