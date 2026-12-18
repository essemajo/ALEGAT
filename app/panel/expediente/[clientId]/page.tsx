import { labelSlot } from '@/lib/schedule.ts';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readIdentity } from '@/lib/auth.ts';
import { clientAppointments, clientLabel, listDocuments, logAccess, messages } from '@/lib/cases.ts';
import { MODE_LABEL } from '@/lib/config.ts';
import { one } from '@/lib/db.ts';
import { requireLawyer } from '@/lib/session.ts';
import { responderCliente } from '../../../actions';
import { Chat } from '@/components/chat';
import { PanelShell } from '@/components/panel';
import { StatusTag, fecha } from '@/components/ui';

export default async function Expediente({ params }: { params: Promise<{ clientId: string }> }) {
  const { user } = await requireLawyer();
  const { clientId } = await params;
  if (!one('SELECT 1 FROM users WHERE id = ? AND role = ?', clientId, 'client')) notFound();
  logAccess(user.id, 'lawyer', clientId, null, 'abrió el expediente');
  const c = clientLabel(clientId);
  const citas = clientAppointments(clientId);
  // El nombre solo se muestra si alguna consulta pagada no es anónima.
  const muestraNombre = citas.some((a) => !a.anonymous && a.status !== 'pendiente_pago');
  const nombre = muestraNombre ? readIdentity(clientId)?.name : null;
  const docs = listDocuments(clientId);
  return (
    <PanelShell title={nombre ?? c.alias} back="/panel">
      <div className="ayuda">{c.state}{nombre ? ` · ${c.alias}` : ' · consulta anónima'}</div>
      <section className="tarjeta">
        <h2 className="etq">Consultas</h2>
        <div className="lista">
          {citas.map((a) => (
            <Link key={a.id} href={`/panel/consulta/${a.id}`} className="fila" style={{ justifyContent: 'space-between' }}>
              <div><div style={{ fontWeight: 600 }}>{labelSlot(a.slot)}</div><div className="ayuda">{MODE_LABEL[a.mode]} · {a.duration} min{a.topic ? ` · ${a.topic}` : ''}</div></div>
              <StatusTag status={a.status} />
            </Link>
          ))}
        </div>
      </section>
      <section className="tarjeta">
        <h2 className="etq">Documentos · {docs.length}</h2>
        <p className="ayuda" style={{ marginTop: 4 }}>Se descargan con tu nombre, fecha y hora como marca de agua. El cliente ve cada descarga.</p>
        <div className="lista">
          {docs.length ? docs.map((d) => (
            <a key={d.id} href={`/api/documentos/${d.id}?como=abogada`} className="fila" style={{ justifyContent: 'space-between' }}>
              <div><div style={{ fontWeight: 600 }}>{d.title}</div><div className="ayuda">{d.person} · {d.type} · {d.pages} pág · {fecha(d.created_at)}</div></div>
              <span style={{ color: 'var(--vino)', fontWeight: 600 }}>Descargar</span>
            </a>
          )) : <p className="ayuda">El cliente no ha subido documentos.</p>}
        </div>
      </section>
      <section className="tarjeta" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 className="etq">Mensajes</h2>
        <Chat items={messages(clientId)} me="lawyer" send={responderCliente} hidden={{ cliente: clientId }} />
      </section>
    </PanelShell>
  );
}
