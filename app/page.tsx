import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { LAWYER, money, PRICES, SERVED_TEXT } from '@/lib/config.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { Icon, I, TestBanner } from '@/components/ui';
import { Marca, Nombre } from '@/components/logo';

// Bienvenida. Principios: autoridad verificable (sellos), ancla de precio honesta (precios reales),
// visualización del resultado ("sales sabiendo qué hacer"), y respuesta a los miedos antes de que aparezcan.
export default async function Bienvenida() {
  const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
  if (s.status === 'ok') redirect('/inicio');
  if (s.status === 'locked') redirect('/bloqueo');
  const pasos = [
    [I.cal, 'Eliges día y hora', 'Videollamada, llamada o chat. Desde donde estés.'],
    [I.scale, 'Hablas con tu abogada', 'Con cédula profesional verificada.'],
    [I.scroll, 'Te llevas un plan por escrito', 'Qué sigue en tu caso, en palabras claras.'],
  ] as const;
  const miedos = [
    [I.mask, '¿Y si no quiero dar mi nombre?', 'Puedes usar un alias. Tu identidad real queda cifrada y aparte.'],
    [I.lock, '¿Quién ve lo que cuento?', 'Solo tu abogada. Lo que platiques tiene secreto profesional y no se graba.'],
    [I.help, '¿Y si mi caso es “muy pequeño”?', 'Ningún problema es pequeño si te quita el sueño. Para eso es la primera consulta.'],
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
          <p className="texto-oro" style={{ margin: '10px 0 0', fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 16 }}>— {LAWYER.name}, tu abogada</p>
          {/* PNL ética. Acompañar: tres preguntas a las que la persona dice «sí» (civil, familiar, penal),
              con lo que siente, ve y oye. Guiar: una sola acción y lo que se lleva, sin prometer resultados. */}
          <div style={{ margin: '16px 0 0', lineHeight: 1.45, fontSize: 16, opacity: 0.92 }}>
            <div>¿Tienes un papel que no entiendes?</div>
            <div>¿Te piden firmar y no lo ves claro?</div>
            <div>¿Te citaron y no sabes qué decir?</div>
          </div>
          <p style={{ margin: '12px 0 0', lineHeight: 1.5, fontSize: 16 }}><b>Cuéntamelo con tus palabras.</b> Te explico qué significa y cuál es tu siguiente paso.</p>
          <p className="texto-oro" style={{ margin: '16px 0 0', fontSize: 13, fontWeight: 600 }}>Cédula verificada · Cifrado · Puede ser anónimo</p>
        </div>
      </section>

      <div className="cuerpo entra">
        <section className="tarjeta marco-oro">
          <div className="ayuda" style={{ margin: 0 }}>Tu primera consulta de 30 minutos</div>
          <div className="fila" style={{ gap: 10, alignItems: 'baseline', marginTop: 2 }}>
            <span className="serif" style={{ fontSize: 34, color: 'var(--vino)' }}>{money(PRICES.firstConsult)}</span>
            <s className="ayuda" style={{ margin: 0 }}>{money(PRICES.min30)}</s>
          </div>
          <div className="ayuda" style={{ margin: 0 }}>Después: 30 min {money(PRICES.min30)} · 1 hora {money(PRICES.min60)}</div>
        </section>

        <section className="tarjeta">
          <h2 className="etq">Así de fácil</h2>
          <div className="lista">
            {pasos.map(([, t, d], i) => (
              <div key={t} className="fila" style={{ alignItems: 'flex-start' }}>
                <span className="serif texto-oro-osc" style={{ fontSize: 26, width: 20, lineHeight: 1.1 }}>{i + 1}</span>
                <div><div style={{ fontWeight: 600 }}>{t}</div><div className="ayuda" style={{ margin: 0 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </section>

        <section className="tarjeta">
          <h2 className="etq">Lo que quizá te preguntas</h2>
          <div className="lista">
            {miedos.map(([, q, a]) => (
              <div key={q}><div style={{ fontWeight: 600 }}>{q}</div><div className="ayuda" style={{ margin: 0 }}>{a}</div></div>
            ))}
          </div>
        </section>

        <div className="nota oro">Atendemos en {SERVED_TEXT}.</div>
        <p className="ayuda">Esta app no sustituye a un juicio ni a un trámite. Si estás en peligro llama al 911. <Link href="/privacidad" style={{ textDecoration: 'underline' }}>Aviso de privacidad</Link></p>
      </div>
      <div className="pie" style={{ flexDirection: 'column' }}>
        <Link href="/registro" className="btn">Empezar mi consulta</Link>
        <Link href="/entrar" className="btn sec">Ya tengo cuenta</Link>
      </div>
    </main>
  );
}
