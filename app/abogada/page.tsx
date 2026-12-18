import { promoNote } from '@/lib/providers/payments.ts';
import Link from 'next/link';
import { timeIn, zoneForState, zoneName } from '@/lib/schedule.ts';
import { availability, isFirstConsult, ratingStats, servesState } from '@/lib/cases.ts';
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
  const stats = ratingStats();
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Tu abogada" />
      <div className="cuerpo">
        <section className="tarjeta entra" style={{ padding: 0, overflow: 'hidden' }}>
          {LAWYER.retrato ? <img src={LAWYER.retrato} alt={`Foto de ${LAWYER.name}`} className="retrato" style={{ borderRadius: 0, margin: 0, borderBottom: '3px solid #B08A3A' }} /> : <div className="vino-fondo" style={{ height: 72 }} />}
          <div style={{ padding: '0 18px 18px', marginTop: LAWYER.retrato ? 14 : -40 }}>
            {LAWYER.retrato ? null : LAWYER.foto
              ? <span className="monograma" style={{ width: 96, height: 96, boxShadow: 'var(--sombra)' }}><img src={LAWYER.foto} alt={`Foto de ${LAWYER.name}`} width={92} height={92} /></span>
              : <div style={{ width: 80, height: 80, borderRadius: 40, background: 'var(--vino)', color: '#C9A24A', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid #fff', boxShadow: 'var(--sombra)' }}><Icon d={I.scale} size={34} /></div>}
            <div className="serif" style={{ fontSize: 26, marginTop: 10 }}>{LAWYER.name}</div>
            <div className="fila" style={{ gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
              <span className="tag verde fila" style={{ gap: 4 }}><Icon d={I.check} size={13} />Cédula verificable</span>
              <span className="ayuda" style={{ margin: 0 }}>Cédula {LAWYER.cedula}</span>
            </div>
            {(stats.done >= 5 || stats.average !== null) && (
              <div className="fila" style={{ gap: 14, marginTop: 8, fontSize: 14 }}>
                {stats.done >= 5 && <span><b>{stats.done}</b> consultas atendidas</span>}
                {stats.average !== null && <span className="fila" style={{ gap: 4 }}><span style={{ color: 'var(--oro)' }}><Icon d={I.star} size={16} /></span><b>{stats.average}</b> ({stats.ratings} opiniones)</span>}
              </div>
            )}
            {!LAWYER.bio.startsWith('[') && <p style={{ lineHeight: 1.55, margin: '12px 0 10px' }}>{LAWYER.bio}</p>}
            {LAWYER.frase && <blockquote className="cita" style={{ marginBottom: 12 }}>“{LAWYER.frase}”</blockquote>}
            <div className="chips">{LAWYER.areas.map((a) => <span key={a} className="tag oro">{a}</span>)}</div>
            <div className="separador-oro" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, textAlign: 'center' }}>
              {[[I.lock, 'Secreto profesional'], [I.mask, 'Puedes ser anónimo'], [I.scroll, 'Resumen por escrito']].map(([ic, t]) => (
                <div key={t}><span className="icono vino" style={{ margin: '0 auto' }}><Icon d={ic} size={20} /></span><div className="ayuda" style={{ margin: '6px 0 0', fontWeight: 600 }}>{t}</div></div>
              ))}
            </div>
          </div>
        </section>
        {atiende ? (
          <>
            <section className="tarjeta">
              <h2 className="etq">Próximos horarios</h2>
              <div className="lista">
                {libres.length ? libres.map((s) => (
                  <Link key={s.slot} href={`/agendar?horario=${encodeURIComponent(s.slot)}`} className="fila" style={{ justifyContent: 'space-between' }}>
                    <span className="fila" style={{ gap: 10 }}><span className="icono oro" style={{ width: 36, height: 36 }}><Icon d={I.clock} size={18} /></span><span><b>{s.day}</b> · {timeIn(s.slot, tz)} <span className="ayuda">({zoneName(tz)})</span></span></span><span className="tag vino">Elegir</span>
                  </Link>
                )) : <p className="ayuda">No hay horarios libres en los próximos días. Vuelve mañana.</p>}
              </div>
              <p className="ayuda" style={{ marginBottom: 0 }}>Atiende pocas consultas al día para darte tiempo completo.</p>
            </section>
            <div className="nota oro">{primera ? `Tu primera consulta de 30 min cuesta ${money(PRICES.firstConsult)}${promoNote()}.` : `30 min ${money(PRICES.min30)} · 1 hora ${money(PRICES.min60)}.`}</div>
          </>
        ) : (
          <div className="nota rojo">Todavía no atendemos {user.state}. Por ahora solo {SERVED_TEXT}. Te avisaremos cuando lleguemos.</div>
        )}
      </div>
      {atiende && <div className="pie"><Link href="/agendar" className="btn oro brilla">Agendar mi consulta{primera ? ` · ${money(PRICES.firstConsult)}` : ''}</Link></div>}
      <Nav at="abogada" />
    </main>
  );
}
