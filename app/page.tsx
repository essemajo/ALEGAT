import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { money, PRICES, SERVED_TEXT } from '@/lib/config.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { Icon, I, TestBanner } from '@/components/ui';
import { Marca, Nombre } from '@/components/logo';
import { Amparo } from '@/components/ilustraciones';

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
          <div className="fila" style={{ gap: 12 }}><Marca size={56} letra="#FFFFFF" oro="#D8B868" fondo="#4A1422" /><Nombre size={24} color="#fff" /></div>
          <div style={{ position: 'absolute', right: -18, top: 70, opacity: 0.9, pointerEvents: 'none' }}><Amparo size={150} fondo /></div>
          <div className="linea-oro" style={{ marginTop: 22 }}>Desde 1841</div>
          <h1 className="serif" style={{ fontSize: 36, lineHeight: 1.08, margin: '10px 0 0', maxWidth: 250 }}>Tu abogada,<br />a un toque.</h1>
          <p style={{ margin: '12px 0 0', opacity: 0.9, lineHeight: 1.5, fontSize: 16 }}>Cuéntale lo que te preocupa y sal de tu consulta sabiendo exactamente qué hacer.</p>
          <div className="chips" style={{ marginTop: 18, gap: 8 }}>
            <span className="sello"><Icon d={I.check} size={14} />Cédula verificada</span>
            <span className="sello"><Icon d={I.lock} size={14} />Cifrado</span>
            <span className="sello"><Icon d={I.mask} size={14} />Puede ser anónimo</span>
          </div>
        </div>
      </section>

      <div className="cuerpo entra">
        <section className="tarjeta" style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="medalla"><span className="serif" style={{ color: '#2B0A13', fontWeight: 700, fontSize: 13, textAlign: 'center', lineHeight: 1.05 }}>1ª<br />cita</span></div>
          <div style={{ flex: 1 }}>
            <div className="ayuda" style={{ margin: 0 }}>Tu primera consulta de 30 min</div>
            <div className="fila" style={{ gap: 10, alignItems: 'baseline' }}>
              <span className="serif" style={{ fontSize: 34, color: 'var(--vino)', fontWeight: 700 }}>{money(PRICES.firstConsult)}</span>
              <s className="ayuda" style={{ margin: 0, fontSize: 15 }}>{money(PRICES.min30)}</s>
            </div>
            <div className="ayuda" style={{ margin: 0 }}>Precio de bienvenida. Después: 30 min {money(PRICES.min30)} · 1 hora {money(PRICES.min60)}.</div>
          </div>
        </section>

        <section className="tarjeta">
          <h2 className="etq">Así de fácil</h2>
          <div className="lista">
            {pasos.map(([ic, t, d], i) => (
              <div key={t} className="fila" style={{ alignItems: 'flex-start' }}>
                <span className={`icono ${i === 2 ? 'oro' : 'vino'}`}><Icon d={ic} /></span>
                <div><div style={{ fontWeight: 600 }}>{i + 1}. {t}</div><div className="ayuda" style={{ margin: 0 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </section>

        <section className="tarjeta">
          <h2 className="etq">Lo que quizá te preguntas</h2>
          <div className="lista">
            {miedos.map(([ic, q, a]) => (
              <div key={q} className="fila" style={{ alignItems: 'flex-start' }}>
                <span className="icono gris"><Icon d={ic} /></span>
                <div><div style={{ fontWeight: 600 }}>{q}</div><div className="ayuda" style={{ margin: 0 }}>{a}</div></div>
              </div>
            ))}
          </div>
        </section>

        <div className="nota oro">Atendemos en {SERVED_TEXT}.</div>
        <p className="ayuda">Esta app no sustituye a un juicio ni a un trámite. Si estás en peligro llama al 911. <Link href="/privacidad" style={{ textDecoration: 'underline' }}>Aviso de privacidad</Link></p>
      </div>
      <div className="pie" style={{ flexDirection: 'column' }}>
        <Link href="/registro" className="btn oro brilla">Empezar mi consulta</Link>
        <Link href="/entrar" className="btn sec">Ya tengo cuenta</Link>
      </div>
    </main>
  );
}
