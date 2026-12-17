import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAppointment, isFirstConsult, pendingPayment, priceFor, syncPayment } from '@/lib/cases.ts';
import { MODE_LABEL, money } from '@/lib/config.ts';
import { METHOD_LABEL, payments, transferDetails } from '@/lib/providers/payments.ts';
import { requireClient } from '@/lib/session.ts';
import { avisarTransferencia, cambiarFormaDePago, pagar, simularPagoRecibido } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { IdleGuard } from '@/components/guards';
import { Top, TestBanner } from '@/components/ui';

export default async function Pago({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ regreso?: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const { regreso } = await searchParams;
  let a = getAppointment(id);
  if (!a || a.client_id !== user.id) notFound();
  const enlace = a.status === 'pendiente_pago' ? await syncPayment(id) : null;
  a = getAppointment(id)!;
  if (a.status !== 'pendiente_pago') redirect(`/consulta/${id}`);
  const pend = pendingPayment(id);
  const prov = payments();
  const prueba = prov.name === 'prueba';
  const directa = prov.name === 'transferencia';
  const primera = isFirstConsult(user.id);
  const TEXTOS = {
    tarjeta: ['Tarjeta de crédito o débito', 'Se confirma al momento.'],
    oxxo: ['Efectivo en OXXO', 'Se confirma cuando pagues (hasta 24 h).'],
    spei: directa ? ['Transferencia bancaria (SPEI)', 'Te damos la cuenta y una referencia. Se confirma cuando revisemos que llegó.'] : ['Transferencia SPEI', 'Se confirma cuando llegue la transferencia.'],
  } as const;
  const metodos = prov.methods.map((m) => [m, ...TEXTOS[m]] as const);
  const cuenta = directa ? transferDetails() : null;
  const cortoPlazo = prov.methods.some((m) => a.startsAt - Date.now() < prov.minLeadMs(m));
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Pago" back="/inicio" />
      <div className="cuerpo">
        <section className="tarjeta">
          <h2 className="etq">Tu consulta</h2>
          <div className="serif" style={{ fontSize: 24, marginTop: 6 }}>{a.label}</div>
          <div className="ayuda">{MODE_LABEL[a.mode]} · {a.duration} min{a.anonymous ? ' · anónima' : ''}</div>
        </section>
        {pend?.status === 'pendiente' && directa && cuenta ? (
          <>
            <section className="tarjeta" style={{ borderLeft: '3px solid var(--oro)' }}>
              <h2 className="etq">Transfiere exactamente</h2>
              <div className="serif" style={{ fontSize: 34, margin: '4px 0 10px' }}>{money(pend.amount_cents)}</div>
              <div className="lista">
                {cuenta.bank && <div><div className="ayuda">Banco</div><b>{cuenta.bank}</b></div>}
                <div><div className="ayuda">A nombre de</div><b>{cuenta.holder}</b></div>
                <div><div className="ayuda">{cuenta.clabe.length === 18 ? 'CLABE' : 'Número de tarjeta'}</div><b style={{ fontSize: 18, letterSpacing: 1, userSelect: 'all' }}>{cuenta.clabe.length === 18 ? cuenta.clabe.replace(/^(\d{3})(\d{3})(\d{11})(\d)$/, '$1 $2 $3 $4') : cuenta.clabe.replace(/(\d{4})(?=\d)/g, '$1 ')}</b></div>
                <div><div className="ayuda">Concepto o referencia (escríbelo tal cual)</div><b style={{ fontSize: 22, letterSpacing: 2, userSelect: 'all' }}>{pend.provider_ref}</b></div>
              </div>
            </section>
            {pend.notified_at ? (
              <div className="nota verde">Nos avisaste que ya transferiste. Revisamos el banco en horario de oficina y te confirmamos por Mensajes. Tu horario queda apartado mientras tanto.</div>
            ) : (
              <>
                <div className="nota oro">Tienes 1 hora para transferir y avisarnos; si no, el horario se libera.</div>
                <ActionForm action={avisarTransferencia}>
                  <input type="hidden" name="cita" value={id} />
                  <Submit>Ya hice la transferencia</Submit>
                </ActionForm>
              </>
            )}
            <p className="ayuda">En el banco aparece el nombre de la cuenta que transfiere. Solo lo ve quien revisa los pagos; tu abogada te sigue viendo como «{user.alias}» si tu consulta es anónima.</p>
          </>
        ) : pend?.status === 'pendiente' ? (
          <>
            {pend.method === 'tarjeta' ? (
              <div className="nota oro">{regreso ? 'Estamos confirmando tu pago con el banco. Esto tarda unos segundos: recarga la página.' : 'Empezaste a pagar con tarjeta pero no terminaste.'}</div>
            ) : (
              <div className="nota oro">Tu horario queda apartado mientras pagas {money(pend.amount_cents)} {pend.method === 'oxxo' ? 'en OXXO (tienes hasta mañana)' : 'por transferencia SPEI'}. En cuanto llegue el pago, tu consulta se confirma sola.</div>
            )}
            {enlace?.url && <a href={enlace.url} className="btn">{enlace.urlLabel}</a>}
            {prueba && <form action={simularPagoRecibido}><input type="hidden" name="cita" value={id} /><button className="btn sec">Simular que el pago llegó (prueba)</button></form>}
            <form action={cambiarFormaDePago}><input type="hidden" name="cita" value={id} /><button className="btn sec">Cambiar forma de pago</button></form>
          </>
        ) : (
          <ActionForm action={pagar}>
            <input type="hidden" name="cita" value={id} />
            <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
              <label>Forma de pago</label>
              <div className="tarjeta lista" style={{ padding: '4px 14px' }}>
                {metodos.map(([m, t, d], i) => (
                  <label key={m} className="fila" style={{ cursor: 'pointer' }}>
                    <input type="radio" name="metodo" value={m} defaultChecked={i === 0} style={{ width: 20, height: 20 }} />
                    <span style={{ flex: 1 }}><b>{t}</b><br /><span className="ayuda">{d}</span></span>
                    <b>{money(priceFor(user.id, a.duration, m))}</b>
                  </label>
                ))}
              </div>
            </fieldset>
            {primera && a.duration === 30 && prov.methods.length > 1 && <span className="ayuda">La promoción de primera consulta aplica solo con {METHOD_LABEL[prov.promoMethod]}.</span>}
            {cortoPlazo && <span className="ayuda">{directa ? `Tu consulta es muy pronto: para pagar por transferencia necesitamos al menos ${Math.round(prov.minLeadMs('spei') / 3600_000)} horas para confirmarla. Elige un horario más adelante.` : 'Tu consulta es en menos de un día: OXXO y transferencia no alcanzan a confirmarse, paga con tarjeta.'}</span>}
            <div className="nota verde">{directa ? 'Pagas directo a la cuenta de Alegato, sin comisiones.' : `La app no ve ni guarda los datos de tu tarjeta: el pago lo haces en la página segura de ${prueba ? 'el proveedor de pagos' : 'Stripe'}.`} Si tu abogada no puede atenderte, te devolvemos el dinero completo.</div>
            <Submit>{directa ? 'Ver datos para transferir' : 'Pagar'}</Submit>
          </ActionForm>
        )}
        {pend?.status !== 'pendiente' && <Link href="/inicio" className="ayuda" style={{ textAlign: 'center', textDecoration: 'underline' }}>Pagar después (el horario se libera en 15 min)</Link>}
      </div>
    </main>
  );
}
