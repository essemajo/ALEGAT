import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { LAWYER, money, PRICES, SERVED_TEXT } from '@/lib/config.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { situacionesPara } from '@/lib/situaciones.ts';
import { Icon, I, TestBanner } from '@/components/ui';
import { Marca, Nombre } from '@/components/logo';
import { SituacionLink } from '@/components/temas';

const ICONO: Record<string, string> = { acusado: I.shield, victima: I.help, familia: I.family, deuda: I.scroll, renta: I.key, otro: I.chat };

// Portada. Orden pensado para quien llega preocupado:
// 1) se reconoce (acompañar), 2) elige su situación (primer «sí» pequeño), 3) ve el precio y qué se lleva,
// 4) sabe quién la atiende y cómo comprobarlo, 5) resuelve sus miedos. Sin urgencia falsa ni promesas de resultado.
export default async function Bienvenida() {
  const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
  if (s.status === 'ok') redirect('/inicio');
  if (s.status === 'locked') redirect('/bloqueo');
  const situaciones = situacionesPara(LAWYER.areas);
  const iniciales = LAWYER.name.replace(/^(Lic\.|Licda\.|Mtra\.|Dra\.)\s*/i, '').split(/\s+/).filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  const pasos = [
    ['Eliges día y hora', 'Videollamada, llamada, WhatsApp o chat. Desde donde estés.'],
    ['Hablas con tu abogada', 'Con cédula profesional que puedes verificar.'],
    ['Te llevas un plan por escrito', 'Qué sigue en tu caso, en palabras claras.'],
  ] as const;
  const miedos = [
    ['¿Y si no quiero dar mi nombre?', 'Puedes usar un alias. Tu identidad real queda cifrada y aparte.'],
    ['¿Quién ve lo que cuento?', 'Solo tu abogada. Lo que platiques tiene secreto profesional y no se graba.'],
    ['¿Y si mi caso es “muy pequeño”?', 'Ningún problema es pequeño si te quita el sueño. Para eso es la primera consulta.'],
    ['¿Puede acompañarme alguien?', 'Sí. Al agendar marca que vendrás con alguien de confianza: tu mamá, una amiga, tu pareja. Y si algo prefieres contarlo a solas, también se puede.'],
    ['¿Puede ser por WhatsApp?', 'Sí. Elige WhatsApp al agendar y tu abogada te marca a tu número a la hora de tu cita. Tus documentos se suben aquí, cifrados.'],
  ] as const;
  return (
    <main className="app">
      <TestBanner />
      <section className="vino-fondo grabado" style={{ padding: '44px 24px 30px', borderRadius: '0 0 28px 28px' }}>
        <div className="entra">
          <div className="fila" style={{ gap: 12 }}><Marca size={56} letra="#FFFFFF" oro="#C9A24A" fondo="#4A1422" lamina /><Nombre size={24} color="#fff" /></div>
          <div className="linea-oro" style={{ marginTop: 22 }}>Desde 1841</div>
          {/* Habla la abogada en primera persona: hay una sola y es real. El momento clave es antes de firmar. */}
          <h1 className="serif" style={{ fontSize: 38, lineHeight: 1.06, margin: '10px 0 0', maxWidth: 300 }}>Antes de firmar,<br />pregúntame.</h1>
          <div className="fila" style={{ gap: 10, marginTop: 12 }}>
            {LAWYER.foto && <img src={LAWYER.foto} alt="" width={40} height={40} className="foto-firma" />}
            <p className="texto-oro" style={{ margin: 0, fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16 }}>— {LAWYER.corto}, tu abogada</p>
          </div>
          {/* PNL ética. Acompañar: tres preguntas a las que la persona dice «sí» (civil, familiar, penal),
              con lo que siente, ve y oye. Guiar: una sola acción y lo que se lleva, sin prometer resultados. */}
          <div style={{ margin: '16px 0 0', lineHeight: 1.45, fontSize: 16, opacity: 0.92 }}>
            <div>¿Tienes un papel que no entiendes?</div>
            <div>¿Te piden firmar y no lo ves claro?</div>
            <div>¿Te citaron y no sabes qué decir?</div>
          </div>
          <p style={{ margin: '12px 0 0', lineHeight: 1.5, fontSize: 16 }}><b>Cuéntamelo con tus palabras.</b> Te explico qué significa y cuál es tu siguiente paso.</p>
          <p className="texto-oro" style={{ margin: '16px 0 0', fontSize: 13, fontWeight: 600 }}>{LAWYER.anos > 0 ? <>{LAWYER.anos} años de experiencia · Cédula verificable</> : <>Cédula verificable · Puede ser anónimo</>}</p>
        </div>
      </section>

      <div className="cuerpo">
        {/* Primer «sí» pequeño: elegir su situación con sus palabras. Se recuerda al agendar. */}
        <section className="tarjeta revela">
          <h2 className="etq">¿Qué te está pasando?</h2>
          <div className="situaciones">
            {situaciones.map((x) => (
              <SituacionLink key={x.id} area={x.area} href="/registro" className="situacion tocable">
                <span className="icono vino"><Icon d={ICONO[x.id] ?? I.help} /></span>
                <span style={{ flex: 1, minWidth: 0 }}>
                  <span className="area">{x.area === 'Otro' ? 'Otro asunto' : x.area}</span>
                  <b>{x.frase}</b>
                  <span className="ejemplo">{x.ejemplo}</span>
                </span>
                <span className="flecha" aria-hidden>›</span>
              </SituacionLink>
            ))}
          </div>
        </section>

        <section className="tarjeta marco-oro revela">
          <div className="ayuda" style={{ margin: 0 }}>Tu primera consulta de 30 minutos</div>
          <div className="fila" style={{ gap: 10, alignItems: 'baseline', marginTop: 2 }}>
            <span className="serif" style={{ fontSize: 40, color: 'var(--vino)' }}>{money(PRICES.firstConsult)}</span>
            <s className="ayuda" style={{ margin: 0 }}>{money(PRICES.min30)}</s>
          </div>
          <div className="ayuda" style={{ margin: 0 }}>Después: 30 min {money(PRICES.min30)} · 1 hora {money(PRICES.min60)}</div>
          <div className="separador-oro" />
          <div className="fila" style={{ gap: 10, alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--verde)', marginTop: 1 }}><Icon d={I.check} size={18} /></span>
            <span style={{ fontSize: 14.5, lineHeight: 1.45 }}>Si tu abogada no puede tomar tu caso por conflicto de interés, <b>te devolvemos tu pago completo.</b></span>
          </div>
        </section>

        {/* Visualizar el resultado: el plan por escrito que se lleva. */}
        <section className="revela">
          <h2 className="etq" style={{ margin: '4px 4px 10px' }}>Esto te llevas</h2>
          <div className="hoja">
            <div className="fila" style={{ justifyContent: 'space-between' }}>
              <span className="serif" style={{ fontSize: 19 }}>Resumen de tu consulta</span>
              <Marca size={30} lamina fondo="#FFFDF8" />
            </div>
            <div className="mini-etq">Lo que revisamos</div>
            <div className="raya" style={{ width: '92%' }} /><div className="raya" style={{ width: '74%' }} />
            <div className="mini-etq">Qué sigue</div>
            {['88%', '70%', '80%'].map((w, i) => (
              <div key={w} className="fila" style={{ gap: 10, marginTop: 8 }}><span className="serif texto-oro-osc" style={{ fontSize: 15, width: 10 }}>{i + 1}</span><div className="raya" style={{ width: w, marginTop: 0 }} /></div>
            ))}
            <div className="firma-hoja texto-oro-osc">{LAWYER.corto}</div>
          </div>
          <p className="ayuda" style={{ margin: '10px 4px 0' }}>Al terminar, tu abogada te deja por escrito lo que revisaron y qué sigue. Lo relees en la app cuando quieras.</p>
        </section>

        <section className="tarjeta revela">
          <h2 className="etq">Así de fácil</h2>
          <div className="lista">
            {pasos.map(([t, d], i) => (
              <div key={t} className="fila" style={{ alignItems: 'flex-start' }}>
                <span className="serif texto-oro-osc" style={{ fontSize: 26, width: 20, lineHeight: 1.1 }}>{i + 1}</span>
                <div><div style={{ fontWeight: 600 }}>{t}</div><div className="ayuda" style={{ margin: 0 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </section>

        {/* Autoridad que se puede comprobar, no que se presume. */}
        <section className="tarjeta revela">
          <h2 className="etq">Quién te atiende</h2>
          {LAWYER.retrato && <img src={LAWYER.retrato} alt={`Foto de ${LAWYER.name}`} className="retrato" />}
          <div className="fila" style={{ gap: 14, marginTop: 12 }}>
            {!LAWYER.retrato && <span className="monograma">{LAWYER.foto ? <img src={LAWYER.foto} alt={`Foto de ${LAWYER.name}`} width={76} height={76} /> : <span>{iniciales || 'A'}</span>}</span>}
            <div style={{ minWidth: 0 }}>
              <div className="serif" style={{ fontSize: 20 }}>{LAWYER.name}</div>
              <div className="ayuda" style={{ margin: 0 }}>Cédula profesional {LAWYER.cedula}</div>
            </div>
          </div>
          {!LAWYER.bio.startsWith('[') && <p style={{ margin: '12px 0 0', lineHeight: 1.5, fontSize: 15 }}>{LAWYER.bio}</p>}
          {LAWYER.frase && <blockquote className="cita">“{LAWYER.frase}”</blockquote>}
          <a href="https://www.cedulaprofesional.sep.gob.mx" target="_blank" rel="noopener noreferrer" className="enlace-oro">Verifica su cédula en la SEP ↗</a>
        </section>

        {LAWYER.areas.includes('Penal') && (
          <section className="nota oro revela" style={{ lineHeight: 1.5 }}>
            <b>Si te detienen o te citan a declarar:</b> tienes derecho a guardar silencio y a que te asista un abogado desde el primer momento. Una confesión sin abogado no tiene valor.
            <div style={{ fontSize: 12.5, marginTop: 6, opacity: 0.85 }}>Constitución Política, art. 20, apartado B, fracciones II y VIII.</div>
          </section>
        )}

        <section className="tarjeta revela">
          <div className="fila" style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <h2 className="etq">Lo que quizá te preguntas</h2>
            <img src="/monita/pulgar.svg" alt="" width={64} height={74} style={{ marginTop: -18 }} />
          </div>
          <div className="lista">
            {miedos.map(([q, a]) => (
              <div key={q}><div style={{ fontWeight: 600 }}>{q}</div><div className="ayuda" style={{ margin: 0 }}>{a}</div></div>
            ))}
          </div>
        </section>

        {/* Contra perfiles falsos: confianza que se comprueba. Enlazada desde la publicación fijada de Instagram. */}
        <Link href="/verifica" className="tarjeta fila tocable revela" style={{ gap: 14, color: 'inherit', textDecoration: 'none' }}>
          <img src="/monita/lupa.svg" alt="" width={64} height={74} style={{ flexShrink: 0 }} />
          <span style={{ flex: 1 }}><b>¿Cómo saber que de verdad somos nosotros?</b><span className="ayuda" style={{ display: 'block', margin: '2px 0 0' }}>Verifica la cédula y nuestros únicos canales antes de pagar.</span></span>
          <span className="flecha" aria-hidden>›</span>
        </Link>

        <div className="nota oro">Atendemos en {SERVED_TEXT}.</div>
        <p className="ayuda">Esta app no sustituye a un juicio ni a un trámite. Si estás en peligro llama al 911. <Link href="/privacidad" style={{ textDecoration: 'underline' }}>Aviso de privacidad</Link></p>
      </div>
      <div className="pie" style={{ flexDirection: 'column', gap: 8 }}>
        <Link href="/registro" className="btn">Empezar mi consulta · {money(PRICES.firstConsult)}</Link>
        <Link href="/entrar" className="ayuda" style={{ margin: 0, fontWeight: 600, color: 'var(--tinta)', padding: '4px 0' }}>Ya tengo cuenta · <span style={{ textDecoration: 'underline' }}>Entrar</span></Link>
      </div>
    </main>
  );
}
