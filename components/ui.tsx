import { AGENDA_TZ } from '@/lib/schedule.ts';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { isTestMode } from '@/lib/providers/mail.ts';

import { Icon, I } from './icons';
export { Icon, I };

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

// Barra de avance del caso: ver el progreso motiva a terminar lo empezado (efecto de progreso dotado).
export function Avance({ status }: { status: string }) {
  const n = status === 'pendiente_pago' ? 1 : status === 'terminada' ? 4 : 2;
  const pasos = ['Agendada', 'Pagada', 'Consulta', 'Resumen'];
  return (
    <div className="pasos" aria-label={`Paso ${Math.min(n + 1, 4)} de 4`}>
      {pasos.map((p, i) => (
        <div key={p} className={`paso ${i < n ? 'hecho' : i === n ? 'ahora' : ''}`}>
          <i>{i < n ? <Icon d={I.check} size={14} /> : i + 1}</i>{p}
        </div>
      ))}
    </div>
  );
}
