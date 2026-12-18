import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { LAWYER, money, PRICES } from '@/lib/config.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { pestana, situacionesPara } from '@/lib/situaciones.ts';
import { TestBanner } from '@/components/ui';
import { Marca, Nombre } from '@/components/logo';
import { SituacionLink } from '@/components/temas';
import { SelloCircular } from '@/components/sello';

// Bienvenida en forma de expediente: tipografía, reglas y folios en vez de bloques de color.
// Principios: ritmo y guía (nombrar lo que siente antes de proponer), autoselección en sus palabras,
// urgencia real (plazos de ley, citados), autoridad verificable (cédula en la SEP) y reversión de riesgo real.
export default async function Bienvenida() {
  const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
  if (s.status === 'ok') redirect('/inicio');
  if (s.status === 'locked') redirect('/bloqueo');
  const situaciones = situacionesPara(LAWYER.areas);
  return (
    <main className="app">
      <TestBanner />
      <div className="liston" aria-hidden />
      <header className="cabecera">
        <span className="fila" style={{ gap: 8 }}><Marca size={34} letra="#6B1E2E" oro="#A8832F" fondo="#FBF8F2" /><Nombre size={17} color="#1B1A17" /></span>
        <Link href="/entrar" className="enlace" style={{ fontSize: 14 }}>Entrar</Link>
      </header>

      <section className="seccion entra" style={{ paddingTop: 34, paddingBottom: 26, position: 'relative', overflow: 'hidden' }}>
        <span className="marca-agua" style={{ right: -60, top: 10 }} aria-hidden><span style={{ display: 'block', opacity: 0.07 }}><Marca size={250} letra="#6B1E2E" oro="#6B1E2E" fondo="#FBF8F2" /></span></span>
        <div className="folio">Consulta legal · Sonora · Baja California · B.C. Sur</div>
        <h1 className="titular" style={{ marginTop: 14 }}>Antes de firmar, declarar o pagar, <em><span className="resaltado">habla con una abogada.</span></em></h1>
        <p className="entradilla">Si llegaste aquí, algo te quita el sueño. Es normal no saber por dónde empezar: para eso es la primera consulta.</p>
      </section>

      <div className="seccion"><hr className="regla" /><h2>¿Qué te está pasando?</h2></div>
      <nav className="seccion archivero" aria-label="Elige tu situación">
        {situaciones.map((x, i) => (
          <SituacionLink key={x.id} id={x.id} href="/registro" className="ficha" style={{ ...pestana(x.area), ['--x' as string]: `${-1 + (i % 3) * 64}px` }}>
            <span className="lengueta">{x.area === 'Otro' ? 'Otro asunto' : x.area}</span>
            <span style={{ flex: 1 }}><b style={{ fontWeight: 600, display: 'block' }}>{x.frase}</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>{x.ejemplo}</span></span>
            <span className="flecha" aria-hidden>→</span>
          </SituacionLink>
        ))}
      </nav>

      {LAWYER.areas.includes('Penal') && (
        <div className="seccion" style={{ marginTop: 22 }}>
          <p className="margen" style={{ margin: 0, borderColor: '#283C73' }}><span className="sig" style={{ color: '#283C73' }}>§</span>Si te acusan de algo, tienes derecho a <b>guardar silencio</b> y a que te asista un abogado desde el primer momento. Una confesión sin abogado no vale. <span className="ayuda">(Constitución, art. 20, apartado B, fracc. II y VIII)</span></p>
        </div>
      )}


      <section className="banda-grana" style={{ marginTop: 34 }}>
        <h2>Lo que te llevas</h2>
        {[
          ['I', '30 minutos con tu abogada', 'Por videollamada, llamada o chat, desde donde estés.'],
          ['II', 'Un plan por escrito', 'Qué hacer, qué no firmar y cuánto tiempo tienes. Queda guardado en tu cuenta.'],
          ['III', 'Tu identidad, protegida', 'Puedes usar un alias. Lo que cuentes tiene secreto profesional y no se graba.'],
        ].map(([n, t, d]) => (
          <div key={n} className="clausula"><span className="rom">{n}.</span><div><b style={{ fontFamily: 'var(--serif)', fontSize: 19, fontWeight: 500 }}>{t}</b><div className="ayuda" style={{ margin: '2px 0 0' }}>{d}</div></div></div>
        ))}
      </section>

      <div className="seccion" style={{ marginTop: 30 }}><hr className="regla" /><h2>Honorarios</h2></div>
      <section className="seccion">
        <table className="honorarios"><tbody>
          <tr className="destaca"><td>Primera consulta · 30 min</td><td>{money(PRICES.firstConsult)}</td></tr>
          <tr><td>Consulta · 30 min</td><td>{money(PRICES.min30)}</td></tr>
          <tr><td>Consulta · 1 hora</td><td>{money(PRICES.min60)}</td></tr>
        </tbody></table>
        <p className="ayuda" style={{ margin: '10px 0 0' }}>IVA incluido. Si la abogada no puede tomar tu caso, te devolvemos el 100 %.</p>
      </section>

      <div className="seccion" style={{ marginTop: 30 }}><hr className="regla" /><h2>Quién te atiende</h2></div>
      <section className="seccion" style={{ paddingBottom: 26 }}>
        <div className="fila" style={{ gap: 16, marginTop: 8, alignItems: 'center' }}>
          <SelloCircular nombre={LAWYER.name} cedula={LAWYER.cedula} />
          <div><div className="firma">{LAWYER.name}</div><div className="mono" style={{ fontSize: 13, color: '#5A5346', marginTop: 2 }}>Cédula profesional {LAWYER.cedula}</div></div>
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.55, margin: '10px 0 8px' }}>{LAWYER.bio}</p>
        <a className="enlace" style={{ fontSize: 14 }} href="https://www.cedulaprofesional.sep.gob.mx" target="_blank" rel="noopener noreferrer">Verifica su cédula en la SEP ↗</a>
        <p className="ayuda" style={{ marginTop: 26 }}>Esta app no sustituye a un juicio ni a un trámite. Si estás en peligro llama al 911. <Link href="/privacidad" style={{ textDecoration: 'underline' }}>Aviso de privacidad</Link></p>
      </section>

      <div className="pie" style={{ flexDirection: 'column', gap: 8 }}>
        <Link href="/registro" className="btn">Empezar mi consulta · {money(PRICES.firstConsult)}</Link>
      </div>
    </main>
  );
}
