import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { getAppointment, isFirstConsult, pendingPayment, priceFor } from '@/lib/cases.ts';
import { MODE_LABEL, money } from '@/lib/config.ts';
import { payments } from '@/lib/providers/payments.ts';
import { isTestMode } from '@/lib/providers/sms.ts';
import { requireClient } from '@/lib/session.ts';
import { pagar, simularPagoRecibido } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { IdleGuard } from '@/components/guards';
import { Top, TestBanner } from '@/components/ui';

export default async function Pago({ params }: { params: Promise<{ id: string }> }) {
  const { user } = await requireClient();
  const { id } = await params;
  const a = getAppointment(id);
  if (!a || a.client_id !== user.id) notFound();
  if (a.status !== 'pendiente_pago') redirect(`/consulta/${id}`);
  const pend = pendingPayment(id);
  const primera = isFirstConsult(user.id);
  const metodos = [
    ['tarjeta', 'Tarjeta de crédito o débito', 'Se confirma al momento.'],
    ['oxxo', 'Efectivo en OXXO', 'Se confirma cuando pagues (hasta 24 h).'],
    ['spei', 'Transferencia SPEI', 'Se confirma cuando llegue la transferencia.'],
  ] as const;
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
        {pend?.status === 'pendiente' ? (
          <>
            <div className="nota oro">Tu horario queda apartado mientras pagas {money(pend.amount_cents)} por {pend.method === 'oxxo' ? 'OXXO' : 'SPEI'}. Te avisamos cuando se confirme.</div>
            <div className="tarjeta ayuda">Las instrucciones de pago te las da el proveedor de pagos. En modo de prueba no hay referencia real.</div>
            {isTestMode() && <form action={simularPagoRecibido}><input type="hidden" name="cita" value={id} /><button className="btn sec">Simular que el pago llegó (prueba)</button></form>}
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
            {primera && a.duration === 30 && <span className="ayuda">La promoción de primera consulta aplica solo con tarjeta.</span>}
            <div className="nota verde">La app no ve ni guarda los datos de tu tarjeta: el pago lo procesa {payments().name === 'prueba' ? 'el proveedor de pagos' : payments().name}. Si tu abogada no puede atenderte, te devolvemos el dinero completo.</div>
            <Submit>Pagar</Submit>
          </ActionForm>
        )}
        <Link href="/inicio" className="ayuda" style={{ textAlign: 'center', textDecoration: 'underline' }}>Pagar después (el horario se libera en 15 min)</Link>
      </div>
    </main>
  );
}
