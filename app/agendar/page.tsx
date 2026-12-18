import { promoNote } from '@/lib/providers/payments.ts';
import { availability, isFirstConsult, servesState } from '@/lib/cases.ts';
import { LAWYER, MODES, MODE_LABEL, money, PRICES } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { timeIn, zoneForState, zoneName } from '@/lib/schedule.ts';
import { agendar } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { IdleGuard } from '@/components/guards';
import { Temas } from '@/components/temas';
import { Icon, I, Top, TestBanner } from '@/components/ui';

const MODO_IC = { video: I.video, llamada: I.phone, chat: I.chat } as const;
const MODO_DESC = { video: 'Cara a cara', llamada: 'Solo voz', chat: 'Por escrito' } as const;

// Agendar. Principios: pasos pequeños (compromiso progresivo), opciones con valor por defecto,
// tarjetas grandes fáciles de tocar y guía gratuita de preparación (reciprocidad).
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
      <Top title="Agendar consulta" sub="Te toma menos de un minuto" back="/abogada" />
      <div className="cuerpo">
        <ActionForm action={agendar}>
          <div className="entra" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <Temas areas={LAWYER.areas} />
            <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
              <label>¿Cómo prefieres hablar?</label>
              <div className="renglones">
                {MODES.map((m, i) => (
                  <label key={m} className="renglon elegir">
                    <input type="radio" name="modo" value={m} defaultChecked={i === 0} />
                    <span className="num" style={{ color: 'var(--tinta)' }}><Icon d={MODO_IC[m]} size={20} /></span>
                    <span style={{ flex: 1 }}><b>{MODE_LABEL[m]}</b><span className="ayuda" style={{ margin: 0 }}> · {MODO_DESC[m]}</span></span>
                    <span className="punto" aria-hidden />
                  </label>
                ))}
              </div>
            </fieldset>
            <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
              <label>Duración</label>
              <div className="renglones">
                <label className="renglon elegir">
                  <input type="radio" name="duracion" value="30" defaultChecked />
                  <span style={{ flex: 1 }}><b>30 minutos</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>{primera ? 'Primera consulta, precio de bienvenida' : 'Para una duda concreta'}</span></span>
                  <span className="mono" style={{ fontSize: 16, color: 'var(--vino)' }}>{primera && <s style={{ color: '#9C9079', marginRight: 6, fontSize: 13 }}>{money(PRICES.min30)}</s>}{money(primera ? PRICES.firstConsult : PRICES.min30)}</span>
                  <span className="punto" aria-hidden />
                </label>
                <label className="renglon elegir">
                  <input type="radio" name="duracion" value="60" />
                  <span style={{ flex: 1 }}><b>1 hora</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>Para revisar papeles con calma</span></span>
                  <span className="mono" style={{ fontSize: 16, color: 'var(--vino)' }}>{money(PRICES.min60)}</span>
                  <span className="punto" aria-hidden />
                </label>
              </div>
              {primera && promoNote() && <span className="ayuda">Precio de primera consulta ({money(PRICES.firstConsult)}) solo{promoNote()}. Con otra forma de pago: {money(PRICES.min30)}.</span>}
            </fieldset>
            <div className="campo">
              <label>Día y hora <span className="ayuda">({zoneName(tz)})</span></label>
              {dias.length === 0 && <p className="ayuda">No hay horarios libres en los próximos días.</p>}
              {dias.map((d) => (
                <div key={d.date} style={{ padding: '10px 0', borderBottom: '1px solid var(--regla)' }}>
                  <div className="folio" style={{ marginBottom: 8, color: 'var(--tinta)' }}>{d.label}</div>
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
              <label htmlFor="tema">Cuéntale en una frase qué pasó (opcional)</label>
              <textarea id="tema" name="tema" className="input" maxLength={450} placeholder="Ej. Mi arrendador no me regresa el depósito." />
              <span className="ayuda fila" style={{ gap: 6 }}><Icon d={I.lock} size={14} />Se guarda cifrado. Solo lo lee tu abogada.</span>
            </div>
            <div className="campo">
              <label htmlFor="contraparte">Nombre de la otra persona o empresa (opcional)</label>
              <input id="contraparte" name="contraparte" className="input" maxLength={120} placeholder="Con quién es el problema" />
              <span className="ayuda">Sirve para revisar que tu abogada no represente ya a esa persona.</span>
            </div>
            <label className="fila" style={{ gap: 12, alignItems: 'flex-start' }}>
              <input type="checkbox" name="anonimo" defaultChecked style={{ width: 20, height: 20, marginTop: 2, accentColor: 'var(--vino)' }} />
              <span><b>Consulta anónima.</b> <span className="ayuda">Tu abogada no ve tu nombre ni tu número, solo «{user.alias}».</span></span>
            </label>
            <Submit>Continuar al pago</Submit>
            <span className="ayuda" style={{ textAlign: 'center' }}>Apartamos tu horario 15 minutos mientras pagas.</span>
          </div>
        </ActionForm>
      </div>
    </main>
  );
}
