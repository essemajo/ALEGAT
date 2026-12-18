import { promoNote } from '@/lib/providers/payments.ts';
import Link from 'next/link';
import { timeIn, zoneForState, zoneName } from '@/lib/schedule.ts';
import { availability, isFirstConsult, servesState } from '@/lib/cases.ts';
import { LAWYER, money, PRICES, SERVED_TEXT } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { IdleGuard } from '@/components/guards';
import { Icon, I, Nav, Top, TestBanner } from '@/components/ui';

export default async function TuAbogada() {
  const { user } = await requireClient();
  const atiende = servesState(user.state);
  const libres = availability().flatMap((d) => d.slots.filter((s) => s.free).map((s) => ({ ...s, day: d.label }))).slice(0, 3);
  const primera = isFirstConsult(user.id);
  const tz = zoneForState(user.state);
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Tu abogada" />
      <div className="cuerpo">
        <section className="tarjeta">
          <div className="fila">
            <div style={{ width: 64, height: 64, borderRadius: 32, background: 'var(--vino)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Icon d={I.scale} size={30} /></div>
            <div>
              <div className="serif" style={{ fontSize: 24 }}>{LAWYER.name}</div>
              <div className="ayuda">Cédula {LAWYER.cedula}</div>
              <span className="tag verde" style={{ display: 'inline-block', marginTop: 4 }}>Cédula verificada</span>
            </div>
          </div>
          <p style={{ lineHeight: 1.5, margin: '12px 0 8px' }}>{LAWYER.bio}</p>
          <div className="chips">{LAWYER.areas.map((a) => <span key={a} className="tag oro">{a}</span>)}</div>
        </section>
        {atiende ? (
          <>
            <section className="tarjeta">
              <h2 className="etq">Próximos horarios</h2>
              <div className="lista">
                {libres.length ? libres.map((s) => (
                  <Link key={s.slot} href={`/agendar?horario=${encodeURIComponent(s.slot)}`} className="fila" style={{ justifyContent: 'space-between' }}>
                    <span>{s.day} · {timeIn(s.slot, tz)} <span className="ayuda">({zoneName(tz)})</span></span><span style={{ color: 'var(--vino)', fontWeight: 600 }}>Elegir</span>
                  </Link>
                )) : <p className="ayuda">No hay horarios libres en los próximos días. Vuelve mañana.</p>}
              </div>
              <p className="ayuda" style={{ marginBottom: 0 }}>Cupo limitado: atiende pocas consultas al día para darte tiempo completo.</p>
            </section>
            <div className="nota oro">{primera ? `Tu primera consulta de 30 min cuesta ${money(PRICES.firstConsult)}${promoNote()}.` : `30 min ${money(PRICES.min30)} · 1 hora ${money(PRICES.min60)}.`}</div>
          </>
        ) : (
          <div className="nota rojo">Todavía no atendemos {user.state}. Por ahora solo {SERVED_TEXT}. Te avisaremos cuando lleguemos.</div>
        )}
      </div>
      {atiende && <div className="pie"><Link href="/agendar" className="btn">Agendar consulta{primera ? ` · ${money(PRICES.firstConsult)}` : ''}</Link></div>}
      <Nav at="abogada" />
    </main>
  );
}
