import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { money, PRICES } from '@/lib/config.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { TestBanner } from '@/components/ui';
import { Marca, Nombre } from '@/components/logo';

export default async function Bienvenida() {
  const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
  if (s.status === 'ok') redirect('/inicio');
  if (s.status === 'locked') redirect('/bloqueo');
  const pasos = [
    ['Agenda en minutos', 'Elige día y hora. Videollamada, llamada o chat.'],
    ['Habla con tu abogada', 'Cédula verificada y asegurada.'],
    ['Recibe un resumen por escrito', 'Qué sigue en tu caso, en palabras claras.'],
  ];
  return (
    <main className="app">
      <TestBanner />
      <section className="hero" style={{ paddingTop: 36, paddingBottom: 28 }}>
        <div className="fila" style={{ gap: 12 }}><Marca size={64} letra="#FFFFFF" oro="#D8B868" fondo="#5A1A2A" /><Nombre size={27} color="#fff" /></div>
        <h1 style={{ fontSize: 36 }}>Consulta legal con una abogada verificada</h1>
        <p style={{ margin: '8px 0 0', color: '#D8B868', fontSize: 13, letterSpacing: 1 }}>Desde 1841, México protege a su gente. Hoy, desde tu celular.</p>
        <p style={{ margin: '12px 0 0', opacity: 0.9, lineHeight: 1.5 }}>Primera consulta de 30 minutos por {money(PRICES.firstConsult)}. Sin dar tu nombre si no quieres.</p>
      </section>
      <div className="cuerpo">
        <div className="tarjeta lista">
          {pasos.map(([t, d], i) => (
            <div key={t} className="fila" style={{ alignItems: 'flex-start' }}>
              <span className="serif" style={{ fontSize: 26, color: 'var(--oro)', width: 22 }}>{i + 1}</span>
              <div><div style={{ fontWeight: 600 }}>{t}</div><div className="ayuda">{d}</div></div>
            </div>
          ))}
        </div>
        <div className="nota oro">Atendemos Ciudad de México y Estado de México. Después: 30 min {money(PRICES.min30)} · 1 hora {money(PRICES.min60)}.</div>
        <p className="ayuda">Esta app no sustituye a un juicio ni a un trámite. Si estás en peligro llama al 911. <Link href="/privacidad" style={{ textDecoration: 'underline' }}>Aviso de privacidad</Link></p>
      </div>
      <div className="pie" style={{ flexDirection: 'column' }}>
        <Link href="/registro" className="btn">Crear cuenta</Link>
        <Link href="/entrar" className="btn sec">Ya tengo cuenta</Link>
      </div>
    </main>
  );
}
