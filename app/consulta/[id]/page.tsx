import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAppointment, getRating, getSummary } from '@/lib/cases.ts';
import { LAWYER, MODE_LABEL } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { IdleGuard } from '@/components/guards';
import { Anillo } from '@/components/cuenta';
import { Calificar } from '@/components/calificar';
import { Estampa } from '@/components/ilustraciones';
import { Avance, Icon, I, Nav, StatusTag, Top, TestBanner } from '@/components/ui';

// Mi consulta. Antes: sala de espera que baja la ansiedad (cuenta regresiva, qué preparar, privacidad).
// Después: el resumen como documento con sello, y un cierre amable (calificación).
export default async function Consulta({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.client_id !== user.id) notFound();
  if (a.status === 'pendiente_pago') redirect(`/pago/${id}`);
  const resumen = getSummary(id);
  const calificada = getRating(id);
  const abierta = a.status === 'confirmada' && Date.now() > a.startsAt - 10 * 60_000 && Date.now() < a.startsAt + (a.duration + 30) * 60_000;
  const espera = a.status === 'confirmada' && Date.now() < a.startsAt + (a.duration + 30) * 60_000;
  const wa = LAWYER.whatsapp ? `https://wa.me/${LAWYER.whatsapp}?text=${encodeURIComponent('Hola, tengo una consulta en Ampara el ' + a.label)}` : null;
  const prepara = [
    ...(a.mode === 'chat'
      ? ['Ten a la mano tus documentos (puedes subirlos antes)', 'Escribe tus preguntas más urgentes', 'El chat queda guardado y cifrado en tu cuenta']
      : a.mode === 'whatsapp'
        ? [`Ten tu celular con batería y WhatsApp abierto: te marcamos al número que termina en ${a.phoneEnd ?? '····'}`, 'Sube tus documentos aquí en la app antes de la llamada, no por WhatsApp', 'Ten tus 3 preguntas más urgentes escritas']
        : ['Busca un lugar tranquilo y con buena señal', a.mode === 'video' ? 'Usa audífonos si puedes' : 'Ten tu celular con batería', 'Ten tus documentos y tus 3 preguntas a la mano']),
    ...(a.companion ? ['Al empezar, dile a tu abogada quién te acompaña. Si hay algo que prefieras contar a solas, también se puede'] : []),
  ];
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Mi consulta" back="/inicio" />
      <div className="cuerpo entra">
        {espera ? (
          <section className="vino-fondo grabado" style={{ borderRadius: 22, padding: '22px 18px', textAlign: 'center' }}>
            <div className="linea-oro" style={{ justifyContent: 'center' }}>{MODE_LABEL[a.mode]} · {a.duration} min</div>
            <div style={{ margin: '16px 0' }}><Anillo hasta={a.startsAt} fondo="#3E1220" /></div>
            <div className="serif" style={{ fontSize: 22 }}>{a.label}</div>
            <div style={{ fontSize: 13, opacity: 0.8, marginTop: 2 }}>Con {LAWYER.name}{a.anonymous ? ' · como «' + user.alias + '»' : ''}</div>
            <div style={{ marginTop: 16 }}>
              {a.mode === 'chat' ? (
                <Link href="/mensajes" className="btn oro"><Icon d={I.chat} />Ir al chat</Link>
              ) : a.mode === 'whatsapp' ? (
                <div style={{ fontSize: 14, lineHeight: 1.45 }}><Icon d={I.wa} size={18} /> Tu abogada te marcará por WhatsApp a la hora de tu cita, al número que termina en <b>{a.phoneEnd ?? '····'}</b>.</div>
              ) : abierta ? (
                <Link href={`/consulta/${id}/sala`} className="btn oro brilla"><Icon d={a.mode === 'video' ? I.video : I.phone} />Entrar a la {a.mode === 'video' ? 'videollamada' : 'llamada'}</Link>
              ) : (
                <div style={{ fontSize: 13, opacity: 0.85 }}>El botón para entrar aparece 10 minutos antes.</div>
              )}
            </div>
            <p style={{ margin: '14px 0 0', fontSize: 12.5, color: '#C9A24A' }}>No se graba · Secreto profesional</p>
          </section>
        ) : (
          <section className="tarjeta">
            <div className="fila" style={{ justifyContent: 'space-between' }}><h2 className="etq">{MODE_LABEL[a.mode]} · {a.duration} min</h2><StatusTag status={a.status} /></div>
            <div className="serif" style={{ fontSize: 24, marginTop: 6 }}>{a.label}</div>
            <div className="ayuda">Con {LAWYER.name}{a.anonymous ? ' · consulta anónima' : ''}</div>
          </section>
        )}

        {a.status === 'confirmada' && (
          <section className="tarjeta fila" style={{ gap: 16 }}>
            <Estampa />
            <div><div className="serif" style={{ fontSize: 20 }}>Tu horario es tuyo</div><p className="ayuda" style={{ margin: '4px 0 0' }}>Recibimos tu pago. Te esperamos a la hora indicada.</p></div>
          </section>
        )}
        <section className="tarjeta">
          <h2 className="etq">Avance de tu asunto</h2>
          <Avance status={a.status} />
        </section>

        {a.status === 'revision_conflicto' && <div className="nota oro">Tu pago está confirmado. Estamos revisando la agenda; te escribimos en unas horas. Si no podemos atenderte, te devolvemos el dinero completo.</div>}

        {espera && (
          <section className="tarjeta">
            <h2 className="etq">Para aprovechar cada minuto</h2>
            <div className="lista">
              {prepara.map((x) => <div key={x} className="fila"><span className="icono verde" style={{ width: 32, height: 32 }}><Icon d={I.check} size={16} /></span>{x}</div>)}
            </div>
            {a.topic && <p className="ayuda" style={{ margin: '8px 0 0' }}>Tu tema: «{a.topic}»</p>}
          </section>
        )}

        {resumen && (
          <article className="documento">
            <div className="fila" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="linea-oro" style={{ color: '#8E6E28' }}>Ampara</div>
                <h2 className="serif" style={{ fontSize: 24, margin: '6px 0 0', color: 'var(--vino)' }}>Resumen de tu consulta</h2>
                <div className="ayuda" style={{ margin: 0 }}>{a.label}</div>
              </div>
              <div className="medalla"><Icon d={I.scale} size={28} /></div>
            </div>
            <div className="separador-oro" />
            <p style={{ whiteSpace: 'pre-wrap', lineHeight: 1.65, margin: 0 }}>{resumen}</p>
            <div className="separador-oro" />
            <div className="serif" style={{ fontSize: 17 }}>{LAWYER.name}</div>
            <div className="ayuda" style={{ margin: 0 }}>Cédula profesional {LAWYER.cedula}</div>
          </article>
        )}
        {resumen && !calificada && <Calificar cita={id} />}
        {resumen && calificada && <div className="nota verde fila" style={{ justifyContent: 'center', gap: 6 }}><span style={{ color: 'var(--oro)' }}><Icon d={I.star} size={18} /></span>Calificaste con {calificada} de 5. ¡Gracias por ayudarnos a mejorar!</div>}
        {resumen && <Link href="/agendar" className="btn sec">Agendar seguimiento</Link>}

        <div className="rejilla2">
          <Link href="/documentos/subir" className="btn sec"><Icon d={I.plus} size={18} />Documento</Link>
          <Link href="/mensajes" className="btn sec"><Icon d={I.chat} size={18} />Mensajes</Link>
        </div>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn sec">Escribir por WhatsApp</a>}
        {wa && <p className="ayuda">WhatsApp no es parte de Ampara: no mandes documentos por ahí.</p>}
      </div>
      <Nav at="inicio" />
    </main>
  );
}
