'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { area, pestana, situacionesPara } from '@/lib/situaciones.ts';

const CLAVE = 'ampara_situacion';

// Recuerda, solo mientras la pestaña esté abierta, la situación que eligió en la bienvenida.
export function SituacionLink({ id, href, children, className, style }: { id: string; href: string; children: React.ReactNode; className?: string; style?: CSSProperties }) {
  return <a href={href} className={className} style={style} onClick={() => { try { sessionStorage.setItem(CLAVE, id); } catch { /* sin almacenamiento */ } }}>{children}</a>;
}

// Elegir la situación en palabras propias + guía gratuita para preparar la consulta (reciprocidad).
export function Temas({ areas }: { areas: string[] }) {
  const lista = situacionesPara(areas);
  const [sel, setSel] = useState('');
  useEffect(() => {
    try { const id = sessionStorage.getItem(CLAVE); if (id && lista.some((s) => s.id === id)) setSel(id); sessionStorage.removeItem(CLAVE); } catch { /* nada */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const elegida = lista.find((s) => s.id === sel);
  return (
    <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
      <label>¿Qué te está pasando?</label>
      <div className="archivero">
        {lista.map((s, i) => (
          <label key={s.id} className="ficha elegir" style={{ ...pestana(s.area), ['--x' as string]: `${-1 + (i % 3) * 64}px` } as CSSProperties}>
            <input type="radio" name="area" value={s.area === 'Otro' ? '' : s.area} checked={sel === s.id} onChange={() => setSel(s.id)} />
            <span className="lengueta">{s.area === 'Otro' ? 'Otro asunto' : s.area}</span>
            <span style={{ flex: 1 }}>
              <b style={{ display: 'block' }}>{s.frase}</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>{s.ejemplo}</span>
            </span>
            <span className="punto" aria-hidden />
          </label>
        ))}
      </div>
      {elegida && (
        <div className="margen" style={{ animation: 'subir .35s ease both', borderColor: area(elegida.area).vivo }}>
          <b>Para aprovechar tus minutos, ten a la mano:</b>
          <ol style={{ margin: '6px 0 0', paddingLeft: 18, lineHeight: 1.6 }}>{elegida.guia.map((x) => <li key={x}>{x}</li>)}</ol>
        </div>
      )}
    </fieldset>
  );
}
