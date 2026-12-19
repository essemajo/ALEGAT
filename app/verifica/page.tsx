import Link from 'next/link';
import { headers } from 'next/headers';
import { INSTAGRAM, LAWYER, money, PRICES } from '@/lib/config.ts';
import { Icon, I, Top } from '@/components/ui';

export const dynamic = 'force-dynamic';

// «¿Cómo saber que de verdad somos nosotros?». Página pública contra perfiles falsos de abogados.
// Se enlaza desde la publicación fijada de Instagram y desde la portada.
export default async function Verifica() {
  const h = await headers();
  let sitio = h.get('x-forwarded-host') ?? h.get('host') ?? '';
  if (process.env.APP_URL) try { sitio = new URL(process.env.APP_URL).host; } catch { /* se usa el host de la petición */ }
  const wa = LAWYER.whatsapp ? LAWYER.whatsapp.replace(/^52/, '').replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3') : '';
  const reglas = [
    ['El pago se hace solo dentro de la app', `A la cuenta y con la referencia que la app te muestra al agendar. La primera consulta cuesta ${money(PRICES.firstConsult)}; no hay cobros extra por mensaje.`],
    ['Nunca te pedimos dinero urgente por mensaje', 'Ni «pago para liberar a tu familiar», ni «anticipo para que no se pierda el caso», ni depósitos a nombre de otra persona.'],
    ['Nadie serio te garantiza ganar', 'Te explicamos tus opciones y qué puede pasar. Si alguien te promete un resultado seguro, desconfía.'],
    ['Tus documentos van en la app', 'Se guardan cifrados. No te pedimos fotos de tu INE ni de tus papeles por redes sociales.'],
  ] as const;
  return (
    <main className="app">
      <Top title="¿Somos nosotros?" sub="Cómo evitar estafas" back="/" />
      <div className="cuerpo entra">
        <section className="tarjeta fila" style={{ gap: 14, alignItems: 'center' }}>
          <img src="/monita/lupa.svg" alt="" width={96} height={111} style={{ flexShrink: 0 }} />
          <div>
            <h2 className="serif" style={{ fontSize: 22, margin: 0, color: 'var(--vino)' }}>Antes de pagar, comprueba que somos nosotros</h2>
            <p className="ayuda" style={{ margin: '6px 0 0' }}>Hay perfiles falsos de abogados que piden dinero en redes. Toma un minuto y revisa esto.</p>
          </div>
        </section>

        <section className="tarjeta">
          <h2 className="etq">1. Verifica la cédula</h2>
          <div className="serif" style={{ fontSize: 19, marginTop: 6 }}>{LAWYER.name}</div>
          <div className="fila" style={{ gap: 8, marginTop: 4 }}><span className="tag verde fila" style={{ gap: 4 }}><Icon d={I.check} size={13} />Cédula profesional</span><b style={{ letterSpacing: 1 }}>{LAWYER.cedula}</b></div>
          <ol style={{ margin: '12px 0 0', paddingLeft: 20, lineHeight: 1.55, fontSize: 15 }}>
            <li>Entra al Registro Nacional de Profesionistas de la SEP.</li>
            <li>Busca por el número <b>{LAWYER.cedula}</b> o por su nombre.</li>
            <li>Revisa que el nombre coincida y que diga «Licenciatura en Derecho».</li>
          </ol>
          <a href="https://www.cedulaprofesional.sep.gob.mx" target="_blank" rel="noopener noreferrer" className="enlace-oro">Abrir el registro de la SEP ↗</a>
        </section>

        <section className="tarjeta">
          <h2 className="etq">2. Nuestros únicos canales</h2>
          <div className="lista">
            {sitio && <div className="fila"><span className="icono vino" style={{ width: 36, height: 36 }}><Icon d={I.lock} size={18} /></span><span>La app: <b>{sitio}</b></span></div>}
            {INSTAGRAM && <div className="fila"><span className="icono vino" style={{ width: 36, height: 36 }}><Icon d={I.chat} size={18} /></span><span>Instagram: <b>@{INSTAGRAM}</b></span></div>}
            {wa && <div className="fila"><span className="icono vino" style={{ width: 36, height: 36 }}><Icon d={I.wa} size={18} /></span><span>WhatsApp: <b>{wa}</b> <span className="ayuda">(solo para coordinar, nunca para cobrar)</span></span></div>}
          </div>
          <p className="ayuda" style={{ marginBottom: 0 }}>Si te escriben desde otra cuenta o número diciendo que son Ampara, no son nosotros.</p>
        </section>

        <section className="tarjeta">
          <h2 className="etq">3. Así trabajamos, siempre</h2>
          <div className="lista">
            {reglas.map(([t, d]) => (
              <div key={t} className="fila" style={{ alignItems: 'flex-start' }}>
                <span className="icono verde" style={{ width: 32, height: 32, flexShrink: 0 }}><Icon d={I.check} size={16} /></span>
                <div><div style={{ fontWeight: 600 }}>{t}</div><div className="ayuda" style={{ margin: 0 }}>{d}</div></div>
              </div>
            ))}
          </div>
        </section>

        <div className="nota oro" style={{ lineHeight: 1.5 }}>
          <b>¿Alguien se hizo pasar por nosotros?</b> No le pagues. Repórtalo en la red social donde te escribió y, si ya diste dinero, guarda capturas y comprobantes y denuncia ante la Fiscalía de tu estado. Si quieres, cuéntanos desde la app y te orientamos.
        </div>
      </div>
      <div className="pie" style={{ flexDirection: 'column', gap: 8 }}>
        <Link href="/registro" className="btn">Empezar mi consulta · {money(PRICES.firstConsult)}</Link>
        <Link href="/" className="ayuda" style={{ margin: 0, fontWeight: 600, color: 'var(--tinta)', padding: '4px 0', textDecoration: 'underline' }}>Conocer Ampara</Link>
      </div>
    </main>
  );
}
