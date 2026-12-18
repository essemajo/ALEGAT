'use client';
import { useEffect, useState } from 'react';
import { situacionesPara } from '@/lib/situaciones.ts';

const CLAVE = 'ampara_situacion';

// Recuerda, solo mientras la pestaña esté abierta, la situación que eligió en la bienvenida.
export function SituacionLink({ area, href, children, className }: { area: string; href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className} onClick={() => { try { sessionStorage.setItem(CLAVE, area); } catch { /* sin almacenamiento */ } }}>{children}</a>;
}

// Elegir la situación en palabras propias + guía gratuita para preparar la consulta (reciprocidad).
export function Temas({ areas }: { areas: string[] }) {
  const lista = situacionesPara(areas);
  const [sel, setSel] = useState('');
  useEffect(() => {
    try { const a = sessionStorage.getItem(CLAVE); if (a && lista.some((s) => s.area === a)) setSel(a); sessionStorage.removeItem(CLAVE); } catch { /* nada */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const elegida = lista.find((s) => s.area === sel);
  return (
    <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
      <label>¿Qué te está pasando?</label>
      <div className="renglones">
        {lista.map((s, i) => (
          <label key={s.area} className="renglon elegir">
            <input type="radio" name="area" value={s.area} checked={sel === s.area} onChange={() => setSel(s.area)} />
            <span className="num">{String(i + 1).padStart(2, '0')}</span>
            <span style={{ flex: 1 }}><b>{s.frase}</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>{s.ejemplo}</span></span>
            <span className="punto" aria-hidden />
          </label>
        ))}
      </div>
      {elegida && (
        <div className="margen" style={{ animation: 'subir .35s ease both' }}>
          <b>Para aprovechar tus minutos, ten a la mano:</b>
          <ol style={{ margin: '6px 0 0', paddingLeft: 18, lineHeight: 1.6 }}>{elegida.guia.map((x) => <li key={x}>{x}</li>)}</ol>
        </div>
      )}
    </fieldset>
  );
}
