import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAppointment, getSummary } from '@/lib/cases.ts';
import { LAWYER, MODE_LABEL } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { IdleGuard } from '@/components/guards';
import { Icon, I, Nav, StatusTag, Top, TestBanner } from '@/components/ui';

export default async function Consulta({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.client_id !== user.id) notFound();
  if (a.status === 'pendiente_pago') redirect(`/pago/${id}`);
  const resumen = getSummary(id);
  const abierta = a.status === 'confirmada' && Date.now() > a.startsAt - 10 * 60_000 && Date.now() < a.startsAt + (a.duration + 30) * 60_000;
  const wa = LAWYER.whatsapp ? `https://wa.me/${LAWYER.whatsapp}?text=${encodeURIComponent('Hola, tengo una consulta en Alegato el ' + a.label)}` : null;
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Mi consulta" back="/inicio" />
      <div className="cuerpo">
        <section className="tarjeta" style={{ borderLeft: '3px solid var(--oro)' }}>
          <div className="fila" style={{ justifyContent: 'space-between' }}><h2 className="etq">{MODE_LABEL[a.mode]} · {a.duration} min</h2><StatusTag status={a.status} /></div>
          <div className="serif" style={{ fontSize: 26, marginTop: 6 }}>{a.label}</div>
          <div className="ayuda">Con {LAWYER.name}{a.anonymous ? ' · consulta anónima' : ''}</div>
          {a.topic && <p style={{ margin: '10px 0 0', lineHeight: 1.5 }}>«{a.topic}»</p>}
        </section>
        {a.status === 'revision_conflicto' && <div className="nota oro">Tu pago está confirmado. Estamos revisando la agenda; te escribimos en unas horas. Si no podemos atenderte, te devolvemos el dinero completo.</div>}
        {a.status === 'confirmada' && (a.mode === 'chat' ? (
          <Link href="/mensajes" className="btn"><Icon d={I.chat} />Ir al chat</Link>
        ) : abierta ? (
          <Link href={`/consulta/${id}/sala`} className="btn"><Icon d={a.mode === 'video' ? I.video : I.phone} />Entrar a la {a.mode === 'video' ? 'videollamada' : 'llamada'}</Link>
        ) : (
          <div className="nota verde">El botón para entrar aparece 10 minutos antes de tu hora. Ten a la mano tus documentos.</div>
        ))}
        {resumen && (
          <section className="tarjeta">
            <h2 className="etq">Resumen de tu abogada</h2>
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.55, margin: '8px 0 0' }}>{resumen}</p>
          </section>
        )}
        <div className="rejilla" style={{ gridTemplateColumns: '1fr 1fr' }}>
          <Link href="/documentos/subir" className="btn sec">Subir documento</Link>
          <Link href="/mensajes" className="btn sec">Mensajes</Link>
        </div>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn sec">Escribir por WhatsApp</a>}
        {wa && <p className="ayuda">WhatsApp no es parte de Alegato: no mandes documentos por ahí.</p>}
      </div>
      <Nav at="inicio" />
    </main>
  );
}
