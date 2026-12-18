import { promoNote } from '@/lib/providers/payments.ts';
import { availability, isFirstConsult, servesState } from '@/lib/cases.ts';
import { MODES, MODE_LABEL, money, PRICES } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { timeIn, zoneForState, zoneName } from '@/lib/schedule.ts';
import { agendar } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { IdleGuard } from '@/components/guards';
import { Top, TestBanner } from '@/components/ui';

export default async function Agendar({ searchParams }: { searchParams: Promise<{ horario?: string }> }) {
  const { user } = await requireClient();
  const { horario } = await searchParams;
  const dias = availability().filter((d) => d.slots.some((s) => s.free));
  const primera = isFirstConsult(user.id);
  const tz = zoneForState(user.state);
  if (!servesState(user.state)) {
    return (<main className="app"><Top title="Agendar" back="/abogada" /><div className="cuerpo"><div className="nota rojo">Todavía no atendemos {user.state}.</div></div></main>);
  }
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Agendar consulta" back="/abogada" />
      <div className="cuerpo">
        <ActionForm action={agendar}>
          <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
            <label>¿Cómo quieres tu consulta?</label>
            <div className="chips">
              {MODES.map((m, i) => (
                <label key={m} className="chip fila" style={{ gap: 8 }}><input type="radio" name="modo" value={m} defaultChecked={i === 0} />{MODE_LABEL[m]}</label>
              ))}
            </div>
          </fieldset>
          <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
            <label>Duración</label>
            <div className="chips">
              <label className="chip fila" style={{ gap: 8 }}><input type="radio" name="duracion" value="30" defaultChecked />30 min · {money(primera ? PRICES.firstConsult : PRICES.min30)}</label>
              <label className="chip fila" style={{ gap: 8 }}><input type="radio" name="duracion" value="60" />1 hora · {money(PRICES.min60)}</label>
            </div>
            {primera && promoNote() && <span className="ayuda">Precio de primera consulta ({money(PRICES.firstConsult)}) solo{promoNote()}. Con otra forma de pago: {money(PRICES.min30)}.</span>}
          </fieldset>
          <div className="campo">
            <label>Día y hora ({zoneName(tz)})</label>
            {dias.length === 0 && <p className="ayuda">No hay horarios libres en los próximos días.</p>}
            {dias.map((d) => (
              <div key={d.date} className="tarjeta" style={{ padding: 10 }}>
                <div style={{ fontWeight: 600, marginBottom: 8 }}>{d.label}</div>
                <div className="rejilla">
                  {d.slots.filter((s) => s.free).map((s) => (
                    <label key={s.slot} className="chip fila" style={{ gap: 6, justifyContent: 'center' }}>
                      <input type="radio" name="horario" value={s.slot} defaultChecked={s.slot === horario} required />{timeIn(s.slot, tz)}
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="campo">
            <label htmlFor="tema">¿De qué se trata? (opcional)</label>
            <textarea id="tema" name="tema" className="input" maxLength={500} placeholder="Ej. Mi arrendador no me regresa el depósito." />
            <span className="ayuda">Se guarda cifrado. Solo lo lee tu abogada.</span>
          </div>
          <div className="campo">
            <label htmlFor="contraparte">Nombre de la otra persona o empresa (opcional)</label>
            <input id="contraparte" name="contraparte" className="input" maxLength={120} placeholder="Con quién es el problema" />
            <span className="ayuda">Sirve para revisar que tu abogada no represente ya a esa persona.</span>
          </div>
          <label className="fila" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="anonimo" defaultChecked style={{ width: 20, height: 20, marginTop: 2 }} />
            <span><b>Consulta anónima.</b> <span className="ayuda">Tu abogada no ve tu nombre ni tu número, solo «{user.alias}».</span></span>
          </label>
          <Submit>Continuar al pago</Submit>
          <span className="ayuda">Apartamos tu horario 15 minutos mientras pagas.</span>
        </ActionForm>
      </div>
    </main>
  );
}
