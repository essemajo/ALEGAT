import { labelSlot } from '@/lib/schedule.ts';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { appointmentPhone, clientLabel, getAppointment, getSummary } from '@/lib/cases.ts';
import { MODE_LABEL } from '@/lib/config.ts';
import { requireLawyer } from '@/lib/session.ts';
import { guardarResumen } from '../../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { PanelShell } from '@/components/panel';
import { StatusTag } from '@/components/ui';

export default async function ConsultaAbogada({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireLawyer();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a) notFound();
  // El número completo solo se descifra si la consulta es por WhatsApp y sigue activa.
  const tel = a.mode === 'whatsapp' && a.status === 'confirmada' ? appointmentPhone(id, user.id) : null;
  const wa = tel ? `https://wa.me/52${tel}?text=${encodeURIComponent('Hola, soy tu abogada de Ampara. Te marco para tu consulta de ' + a.label + '.')}` : null;
  const c = clientLabel(a.client_id);
  const resumen = getSummary(id);
  return (
    <PanelShell title={labelSlot(a.slot)} back={`/panel/expediente/${a.client_id}`}>
      <section className="tarjeta">
        <div className="fila" style={{ justifyContent: 'space-between' }}><h2 className="etq">{MODE_LABEL[a.mode]} · {a.duration} min</h2><StatusTag status={a.status} /></div>
        <div style={{ fontWeight: 600, marginTop: 6 }}>{c.alias} · {c.state}</div>
        {a.topic && <p style={{ margin: '8px 0 0', lineHeight: 1.5 }}>«{a.topic}»</p>}
        {a.companion && <div className="nota oro" style={{ marginTop: 10 }}>Vendrá con alguien de confianza. Al empezar, pregunta quién es y ofrece un momento a solas si hace falta.</div>}
      </section>
      {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn">Marcar por WhatsApp · {tel!.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3')}</a>}
      {wa && <p className="ayuda">Marca a la hora de la cita. Pide que los documentos los suba en la app, no por WhatsApp.</p>}
      {a.status === 'confirmada' && a.mode !== 'chat' && a.mode !== 'whatsapp' && <Link href={`/panel/consulta/${id}/sala`} className="btn">Entrar a la {a.mode === 'video' ? 'videollamada' : 'llamada'}</Link>}
      {a.status === 'confirmada' && a.mode === 'chat' && <Link href={`/panel/expediente/${a.client_id}`} className="btn">Ir al chat del cliente</Link>}
      {['confirmada', 'terminada'].includes(a.status) && (
        <section className="tarjeta">
          <h2 className="etq">Resumen para el cliente</h2>
          <p className="ayuda">Qué se habló, qué debe hacer y qué documentos necesita. El cliente lo ve en su app. Al guardarlo la consulta queda terminada.</p>
          <ActionForm action={guardarResumen}>
            <input type="hidden" name="cita" value={id} />
            <textarea name="resumen" className="input" style={{ minHeight: 220 }} maxLength={8000} required defaultValue={resumen ?? ''}
              placeholder={'Lo que me contaste:\n\nMi recomendación:\n\nPróximos pasos:\n1.\n2.\n\nDocumentos que necesitas:'} aria-label="Resumen" />
            <Submit>{resumen ? 'Actualizar resumen' : 'Guardar y terminar consulta'}</Submit>
          </ActionForm>
        </section>
      )}
    </PanelShell>
  );
}
