'use client';
import { useState } from 'react';
import { Icon, I } from './icons';

// Tarjetas de tema + guía gratuita para preparar la consulta (reciprocidad: te damos algo útil antes de pedirte nada más).
const ICONO: Record<string, string> = { Familiar: I.family, Laboral: I.work, Arrendamiento: I.key, Civil: I.scroll, Penal: I.shield, Mercantil: I.folder };
const TONO = ['vino', 'oro', 'azul', 'verde'];
const GUIA: Record<string, string[]> = {
  Familiar: ['Actas de matrimonio o nacimiento que tengas', 'Lo que ganan tú y la otra persona, aunque sea aproximado', 'Fechas clave: cuándo se separaron, desde cuándo no hay apoyo'],
  Laboral: ['Contrato, recibos de nómina o depósitos', 'Fecha de entrada y fecha en que te corrieron o renunciaste', 'Cualquier papel que te hayan pedido firmar (no firmes nada más todavía)'],
  Arrendamiento: ['Contrato de renta, aunque esté vencido', 'Comprobantes de pago o transferencias', 'Fotos del inmueble y mensajes con la otra parte'],
  Civil: ['Contratos, pagarés o recibos', 'Mensajes o correos sobre el acuerdo', 'Fechas y montos que estén en juego'],
};
const GENERAL = ['Los papeles que tengas sobre el tema (foto del celular basta)', 'Fechas importantes, aunque sean aproximadas', 'Tus 3 preguntas más urgentes, escritas'];

export function Temas({ areas }: { areas: string[] }) {
  const [sel, setSel] = useState('');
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
