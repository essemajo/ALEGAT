import Link from 'next/link';
import { appointmentsOn, clientLabel, clientsWithActivity, paymentsNeedingManualRefund, transfersToConfirm, upcomingForLawyer } from '@/lib/cases.ts';
import { MODE_LABEL, money } from '@/lib/config.ts';
import { sourceStats } from '@/lib/fuente.ts';
import { all } from '@/lib/db.ts';
import { labelSlot, mxParts } from '@/lib/schedule.ts';
import { requireLawyer } from '@/lib/session.ts';
import { agregarConflicto, confirmarTransferencia, decidirConflicto, marcarDevuelto } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { PanelShell } from '@/components/panel';
import { StatusTag, fecha } from '@/components/ui';

export default async function Panel({ searchParams }: { searchParams: Promise<{ resumen?: string }> }) {
  await requireLawyer();
  const { resumen } = await searchParams;
  const now = mxParts(Date.now());
  const hoy = appointmentsOn(now.date);
  const proximas = upcomingForLawyer(`${now.date} 23:59`).slice(0, 8);
  const revision = all<{ id: string }>(`SELECT id FROM appointments WHERE status = 'revision_conflicto' ORDER BY slot`);
  const clientes = clientsWithActivity().slice(0, 10);
  const devolver = paymentsNeedingManualRefund();
  const transferencias = transfersToConfirm();
  const fuentes = sourceStats(30);
  const cobrado = all<{ n: number; s: number }>(`SELECT COUNT(*) n, COALESCE(SUM(amount_cents),0) s FROM payments WHERE status = 'pagado' AND created_at > ?`, Date.now() - 30 * 86400_000)[0];
  const fila = (a: ReturnType<typeof appointmentsOn>[number]) => (
    <div key={a.id} className="fila" style={{ justifyContent: 'space-between' }}>
      <Link href={`/panel/expediente/${a.client_id}`} style={{ flex: 1 }}>
        <div style={{ fontWeight: 600 }}>{labelSlot(a.slot).split(' · ')[1]} · {clientLabel(a.client_id).alias}</div>
        <div className="ayuda">{MODE_LABEL[a.mode]} · {a.duration} min{a.companion ? ' · con acompañante' : ''}{a.topic ? ` · ${a.topic.slice(0, 50)}` : ''}</div>
      </Link>
      {a.status === 'confirmada' ? <Link href={`/panel/consulta/${a.id}`} className="btn chico">Abrir</Link> : <StatusTag status={a.status} />}
    </div>
  );
  return (
    <PanelShell title="Tu día">
      {resumen && <div className="nota verde">Resumen guardado. El cliente ya lo puede ver.</div>}
      <section className="tarjeta">
        <h2 className="etq">Hoy · {hoy.length} {hoy.length === 1 ? 'consulta' : 'consultas'}</h2>
        <div className="lista">{hoy.length ? hoy.map(fila) : <p className="ayuda">No tienes consultas hoy.</p>}</div>
      </section>
      {revision.length > 0 && (
        <section className="tarjeta" style={{ borderLeft: '3px solid var(--oro)' }}>
          <h2 className="etq">Posible conflicto de interés</h2>
          <p className="ayuda">El nombre de la otra parte coincide con tu lista. El cliente ya pagó y no sabe el motivo.</p>
          <div className="lista">
            {revision.map(({ id }) => {
              const a = proximas.find((p) => p.id === id) ?? hoy.find((p) => p.id === id);
              return (
                <div key={id}>
                  <div style={{ fontWeight: 600 }}>{a ? `${labelSlot(a.slot)} · ${clientLabel(a.client_id).alias}` : 'Cita'}</div>
                  <div className="fila" style={{ marginTop: 8 }}>
                    <form action={decidirConflicto}><input type="hidden" name="cita" value={id} /><input type="hidden" name="decision" value="ok" /><button className="btn chico">No hay conflicto</button></form>
                    <form action={decidirConflicto}><input type="hidden" name="cita" value={id} /><input type="hidden" name="decision" value="conflicto" /><button className="btn chico peligro">Sí hay: cancelar y reembolsar</button></form>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
      {transferencias.length > 0 && (
        <section className="tarjeta" style={{ borderLeft: '3px solid var(--oro)' }}>
          <h2 className="etq">Transferencias por revisar · {transferencias.length}</h2>
          <p className="ayuda">Busca en el banco un depósito por el monto exacto con esa referencia en el concepto. Confirma solo si lo ves en el banco, no por una captura.</p>
          <div className="lista">
            {transferencias.map((t) => (
              <div key={t.provider_ref}>
                <div className="fila" style={{ justifyContent: 'space-between' }}>
                  <b style={{ letterSpacing: 1 }}>{t.provider_ref}</b><b>{money(t.amount_cents)}</b>
                </div>
                <div className="ayuda">{t.alias} · consulta {t.label} · {t.notified_at ? `avisó ${fecha(t.notified_at)}` : 'todavía no avisa que pagó'}</div>
                <div className="fila" style={{ marginTop: 8 }}>
                  <form action={confirmarTransferencia}><input type="hidden" name="ref" value={t.provider_ref} /><input type="hidden" name="llego" value="si" /><button className="btn chico">Sí llegó</button></form>
                  {t.notified_at && <form action={confirmarTransferencia}><input type="hidden" name="ref" value={t.provider_ref} /><input type="hidden" name="llego" value="no" /><button className="btn chico peligro">No llegó</button></form>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
      {devolver.length > 0 && (
        <section className="tarjeta" style={{ borderLeft: '3px solid var(--rojo)' }}>
          <h2 className="etq">Dinero por devolver a mano</h2>
          <p className="ayuda">Citas canceladas que ya estaban pagadas. Pide al cliente por Mensajes una cuenta para devolverle el dinero y transfiérele.</p>
          <div className="lista">
            {devolver.map((d) => (
              <div key={d.appointment_id + d.created_at} className="fila" style={{ justifyContent: 'space-between' }}>
                <span>{money(d.amount_cents)} · {d.method.toUpperCase()} · {fecha(d.created_at)}</span>
                <form action={marcarDevuelto}><input type="hidden" name="cita" value={d.appointment_id} /><button className="btn chico sec">Ya lo devolví</button></form>
              </div>
            ))}
          </div>
        </section>
      )}
      <section className="tarjeta">
        <h2 className="etq">Próximas</h2>
        <div className="lista">{proximas.length ? proximas.map((a) => <div key={a.id}>{fila(a)}<div className="ayuda">{labelSlot(a.slot).split(' · ')[0]}</div></div>) : <p className="ayuda">Sin consultas agendadas.</p>}</div>
      </section>
      <section className="tarjeta">
        <h2 className="etq">Clientes con actividad</h2>
        <div className="lista">
          {clientes.length ? clientes.map((c) => (
            <Link key={c.id} href={`/panel/expediente/${c.id}`} className="fila" style={{ justifyContent: 'space-between' }}><span style={{ fontWeight: 600 }}>{c.alias}</span><span className="ayuda">{fecha(c.last)}</span></Link>
          )) : <p className="ayuda">Todavía no hay clientes.</p>}
        </div>
      </section>
      <div className="nota oro">Últimos 30 días: {cobrado.n} {cobrado.n === 1 ? 'pago' : 'pagos'} · {money(cobrado.s)} cobrado.</div>
      <section className="tarjeta">
        <h2 className="etq">De dónde llegan · 30 días</h2>
        <p className="ayuda">Cuenta quién se registró desde cada link y cuántas personas ya pagaron una consulta. Usa <b>/ig</b> en la bio de Instagram y <b>/199</b> al contestar mensajes.</p>
        {fuentes.length ? (
          <div className="lista">
            {fuentes.map((f) => (
              <div key={f.source} className="fila" style={{ justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 600 }}>{f.label}</span>
                <span className="ayuda" style={{ margin: 0 }}>{f.registros} {f.registros === 1 ? 'registro' : 'registros'} · <b>{f.pagadas}</b> {f.pagadas === 1 ? 'pagó' : 'pagaron'}</span>
              </div>
            ))}
          </div>
        ) : <p className="ayuda">Todavía no hay registros este mes.</p>}
      </section>
      <section className="tarjeta">
        <h2 className="etq">Lista de conflictos</h2>
        <p className="ayuda">Agrega a tus clientes y contrapartes actuales. Si alguien agenda contra ellos, la cita queda en revisión.</p>
        <ActionForm action={agregarConflicto} resetOnOk>
          <input name="nombre" className="input" placeholder="Nombre completo o razón social" maxLength={120} required aria-label="Nombre" />
          <Submit className="btn sec">Agregar a la lista</Submit>
        </ActionForm>
      </section>
    </PanelShell>
  );
}
