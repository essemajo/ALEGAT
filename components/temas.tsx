'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { Icon, I } from './icons';

// Tarjetas de tema + guía gratuita para preparar la consulta (reciprocidad: te damos algo útil antes de pedirte nada más).
const ICONO: Record<string, string> = { Familiar: I.family, Civil: I.scroll, Penal: I.shield };
const TONO = ['vino', 'oro', 'azul', 'verde'];
const GUIA: Record<string, string[]> = {
  Familiar: ['Actas de matrimonio o nacimiento que tengas', 'Lo que ganan tú y la otra persona, aunque sea aproximado', 'Fechas clave: cuándo se separaron, desde cuándo no hay apoyo'],
  Penal: ['El citatorio, la denuncia o cualquier papel que te hayan entregado', 'Antes de declarar o firmar algo, habla con tu abogada', 'Qué pasó, cuándo y quién más estaba (si estás en peligro, primero llama al 911)'],
  Civil: ['Contratos, pagarés, recibos o contrato de renta', 'Mensajes o correos sobre el acuerdo', 'Fechas y montos que estén en juego'],
};
const GENERAL = ['Los papeles que tengas sobre el tema (foto del celular basta)', 'Fechas importantes, aunque sean aproximadas', 'Tus 3 preguntas más urgentes, escritas'];

const CLAVE = 'ampara_area';

// Recuerda, solo mientras la pestaña esté abierta, el área que eligió en la portada.
export function SituacionLink({ area, href, children, className }: { area: string; href: string; children: ReactNode; className?: string }) {
  return <a href={href} className={className} onClick={() => { try { sessionStorage.setItem(CLAVE, area); } catch { /* sin almacenamiento */ } }}>{children}</a>;
}

export function Temas({ areas }: { areas: string[] }) {
  const [sel, setSel] = useState('');
  useEffect(() => {
    try { const a = sessionStorage.getItem(CLAVE); if (a && [...areas, 'Otro'].includes(a)) setSel(a); sessionStorage.removeItem(CLAVE); } catch { /* nada */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const lista = sel ? GUIA[sel] ?? GENERAL : null;
  return (
    <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
      <label>¿Sobre qué es tu consulta?</label>
      <div className="rejilla2">
        {[...areas, 'Otro'].map((a, i) => (
          <label key={a} className="elegible tocable">
            <input type="radio" name="area" value={a} checked={sel === a} onChange={() => setSel(a)} />
            <span className="marca-ok"><Icon d={I.check} size={14} /></span>
            <span className={`icono ${a === 'Otro' ? 'gris' : TONO[i % TONO.length]}`}><Icon d={ICONO[a] ?? I.help} /></span>
            <div style={{ fontWeight: 600, marginTop: 8 }}>{a === 'Otro' ? 'Otro / no sé' : a}</div>
          </label>
        ))}
      </div>
      {lista && (
        <div className="nota oro" style={{ animation: 'subir .35s ease both' }}>
          <b>Para aprovechar tus minutos, ten a la mano:</b>
          <ul style={{ margin: '6px 0 0', paddingLeft: 18, lineHeight: 1.6 }}>{lista.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      )}
    </fieldset>
  );
}
