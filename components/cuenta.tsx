'use client';
import { useEffect, useState } from 'react';

// Cuenta regresiva en vivo hacia una cita. Reduce la incertidumbre: la persona sabe exactamente cuánto falta.
function partes(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const dos = (n: number) => String(n).padStart(2, '0');

export function Reloj({ hasta }: { hasta: number }) {
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => { setAhora(Date.now()); const t = setInterval(() => setAhora(Date.now()), 1000); return () => clearInterval(t); }, []);
  const p = partes(hasta - (ahora ?? hasta));
  const u = p.d > 0 ? [[p.d, 'DÍAS'], [p.h, 'HORAS'], [p.m, 'MIN']] : [[p.h, 'HORAS'], [p.m, 'MIN'], [p.s, 'SEG']];
  if (ahora !== null && hasta - ahora <= 0) return <div className="reloj"><div className="u" style={{ flex: 3 }}><div className="n">¡Es hora!</div><div className="l">TU CONSULTA EMPEZÓ</div></div></div>;
  return (
    <div className="reloj" aria-label="Tiempo para tu consulta">
      {u.map(([n, l]) => <div key={l} className="u"><div className="n">{ahora === null ? '--' : dos(n as number)}</div><div className="l">{l}</div></div>)}
    </div>
  );
}

// Anillo dorado que se llena durante la última hora antes de la consulta.
export function Anillo({ hasta, fondo = '#1D0A10', relleno = '#D8B868', pista = 'rgba(255,255,255,.12)' }: { hasta: number; fondo?: string; relleno?: string; pista?: string }) {
  const [ahora, setAhora] = useState<number | null>(null);
  useEffect(() => { setAhora(Date.now()); const t = setInterval(() => setAhora(Date.now()), 1000); return () => clearInterval(t); }, []);
  const falta = hasta - (ahora ?? hasta);
  const pct = ahora === null ? 0 : Math.min(100, Math.max(0, 100 - (falta / 3_600_000) * 100));
  const p = partes(falta);
  const texto = ahora === null ? '--:--' : falta <= 0 ? 'Ya' : p.d > 0 ? `${p.d}d ${p.h}h` : p.h > 0 ? `${p.h}:${dos(p.m)}` : `${dos(p.m)}:${dos(p.s)}`;
  const unidad = ahora === null ? '' : falta <= 0 ? 'puedes entrar' : p.d > 0 ? 'faltan' : p.h > 0 ? 'horas' : 'minutos';
  return (
    <div className="anillo" style={{ background: `conic-gradient(${relleno} 0 ${pct}%, ${pista} ${pct}% 100%)` }}>
      <div style={{ background: fondo }}>
        <div className="serif" style={{ fontSize: 54, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>{texto}</div>
        <div style={{ fontSize: 12, opacity: 0.7, marginTop: 4 }}>{unidad}</div>
      </div>
    </div>
  );
}
