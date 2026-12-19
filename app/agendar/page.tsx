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

const MODO_IC = { video: I.video, llamada: I.phone, whatsapp: I.wa, chat: I.chat } as const;
const MODO_DESC = { video: 'Cara a cara, en la app', llamada: 'Solo voz, en la app', whatsapp: 'Te marca a tu número', chat: 'Por escrito, en la app' } as const;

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
              <div className="rejilla2" style={{ gap: 10 }}>
                {MODES.map((m, i) => (
                  <label key={m} className="elegible tocable" style={{ textAlign: 'center', padding: '14px 8px' }}>
                    <input type="radio" name="modo" value={m} defaultChecked={i === 0} />
                    <span className="marca-ok"><Icon d={I.check} size={14} /></span>
                    <span className="icono vino"><Icon d={MODO_IC[m]} /></span>
                    <div style={{ fontWeight: 600, marginTop: 6, fontSize: 14 }}>{MODE_LABEL[m]}</div>
                    <div className="ayuda" style={{ margin: 0 }}>{MODO_DESC[m]}</div>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="campo solo-whatsapp">
              <label htmlFor="whatsapp">Tu número de WhatsApp</label>
              <input id="whatsapp" name="whatsapp" className="input" inputMode="tel" autoComplete="tel-national" maxLength={20} placeholder="10 dígitos, ej. 662 123 4567" />
              <span className="ayuda fila" style={{ gap: 6, alignItems: 'flex-start' }}><Icon d={I.lock} size={14} />Se guarda cifrado y solo lo ve tu abogada para marcarte. Aunque elijas consulta anónima, ella verá este número. Los documentos súbelos aquí en la app, no por WhatsApp.</span>
            </div>
            <fieldset className="campo" style={{ border: 0, padding: 0, margin: 0 }}>
              <label>Duración</label>
              <div className="rejilla2">
                <label className="elegible tocable">
                  <input type="radio" name="duracion" value="30" defaultChecked />
                  <span className="marca-ok"><Icon d={I.check} size={14} /></span>
                  <div style={{ fontWeight: 600 }}>30 minutos</div>
                  <div className="fila" style={{ gap: 8, alignItems: 'baseline' }}>
                    <span className="serif" style={{ fontSize: 22, color: 'var(--vino)' }}>{money(primera ? PRICES.firstConsult : PRICES.min30)}</span>
                    {primera && <s className="ayuda">{money(PRICES.min30)}</s>}
                  </div>
                  <div className="ayuda" style={{ margin: 0 }}>{primera ? 'Precio de bienvenida' : 'Para una duda concreta'}</div>
                </label>
                <label className="elegible tocable">
                  <input type="radio" name="duracion" value="60" />
                  <span className="marca-ok"><Icon d={I.check} size={14} /></span>
                  <div style={{ fontWeight: 600 }}>1 hora</div>
                  <span className="serif" style={{ fontSize: 22, color: 'var(--vino)' }}>{money(PRICES.min60)}</span>
                  <div className="ayuda" style={{ margin: 0 }}>Para revisar papeles con calma</div>
                </label>
              </div>
              {primera && promoNote() && <span className="ayuda">Precio de primera consulta ({money(PRICES.firstConsult)}) solo{promoNote()}. Con otra forma de pago: {money(PRICES.min30)}.</span>}
            </fieldset>
            <div className="campo">
              <label>Día y hora <span className="ayuda">({zoneName(tz)})</span></label>
              {dias.length === 0 && <p className="ayuda">No hay horarios libres en los próximos días.</p>}
              {dias.map((d) => (
                <div key={d.date} className="tarjeta" style={{ padding: 12 }}>
                  <div className="fila" style={{ gap: 8, fontWeight: 600, marginBottom: 8 }}><Icon d={I.cal} size={18} />{d.label}</div>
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
            <label className="elegible" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <input type="checkbox" name="anonimo" defaultChecked style={{ position: 'static', opacity: 1, pointerEvents: 'auto', width: 20, height: 20, marginTop: 2 }} />
              <span><b>Consulta anónima.</b> <span className="ayuda">Tu abogada no ve tu nombre ni tu número, solo «{user.alias}».</span></span>
            </label>
            <label className="elegible" style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
              <input type="checkbox" name="acompanante" style={{ position: 'static', opacity: 1, pointerEvents: 'auto', width: 20, height: 20, marginTop: 2 }} />
              <span><b>Me acompañará alguien de confianza.</b> <span className="ayuda">Tu mamá, una amiga, tu pareja… Tu abogada lo sabrá desde antes.</span></span>
            </label>
            <Submit>Continuar al pago</Submit>
            <span className="ayuda" style={{ textAlign: 'center' }}>Apartamos tu horario 15 minutos mientras pagas.</span>
          </div>
        </ActionForm>
      </div>
    </main>
  );
}
