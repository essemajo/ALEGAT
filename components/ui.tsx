import { AGENDA_TZ } from '@/lib/schedule.ts';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { isTestMode } from '@/lib/providers/mail.ts';

export function Icon({ d, size = 22 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {d.split('|').map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}
export const I = {
  back: 'M15 18l-6-6 6-6',
  scale: 'M12 3v18|M5 21h14|M4 7h16|M7 7l-3 7a3 3 0 0 0 6 0z|M17 7l-3 7a3 3 0 0 0 6 0z',
  home: 'M3 11l9-8 9 8|M5 10v10h14V10',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M4 21a8 8 0 0 1 16 0',
  doc: 'M14 3H6v18h12V7z|M14 3v4h4|M9 13h6|M9 17h6',
  chat: 'M4 5h16v11H8l-4 4z',
  cal: 'M4 6h16v15H4z|M4 10h16|M8 3v4|M16 3v4',
  lock: 'M6 11h12v10H6z|M8 11V8a4 4 0 0 1 8 0v3',
  x: 'M6 6l12 12|M18 6L6 18',
  video: 'M3 7h12v10H3z|M15 10l6-3v10l-6-3',
  phone: 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2',
  check: 'M5 12l5 5L20 7',
  plus: 'M12 5v14|M5 12h14',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
};

export function TestBanner() {
  return isTestMode() ? <div className="modo-prueba">Modo de prueba: hay servicios simulados (pagos, correo o video)</div> : null;
}

export function Top({ title, sub, back, right }: { title: string; sub?: string; back?: string; right?: ReactNode }) {
  return (
    <header className="top">
      {back && <Link href={back} className="atras" aria-label="Regresar"><Icon d={I.back} /></Link>}
      <div className="titulos"><h1>{title}</h1>{sub && <span className="sub">{sub}</span>}</div>
      {right}
    </header>
  );
}

export function Nav({ at }: { at: 'inicio' | 'abogada' | 'documentos' | 'mensajes' }) {
  const items = [
    ['inicio', '/inicio', 'Inicio', I.home],
    ['abogada', '/abogada', 'Tu abogada', I.scale],
    ['documentos', '/documentos', 'Documentos', I.doc],
    ['mensajes', '/mensajes', 'Mensajes', I.chat],
  ] as const;
  return (
    <nav className="nav" aria-label="Menú">
      {items.map(([k, href, label, icon]) => (
        <Link key={k} href={href} aria-current={at === k ? 'page' : undefined}><Icon d={icon} />{label}</Link>
      ))}
    </nav>
  );
}

const STATUS: Record<string, [string, string]> = {
  pendiente_pago: ['Falta pagar', 'oro'],
  confirmada: ['Confirmada', 'verde'],
  revision_conflicto: ['En revisión', 'oro'],
  terminada: ['Terminada', 'verde'],
  cancelada: ['Cancelada', 'rojo'],
};
export function StatusTag({ status }: { status: string }) {
  const [label, tone] = STATUS[status] ?? [status, 'oro'];
  return <span className={`tag ${tone}`}>{label}</span>;
}

export function fecha(ms: number) {
  return new Date(ms).toLocaleString('es-MX', { timeZone: AGENDA_TZ, day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}
