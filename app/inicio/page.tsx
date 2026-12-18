import Link from 'next/link';
import { listSessions } from '@/lib/auth.ts';
import { clientAppointments, listDocuments } from '@/lib/cases.ts';
import { LAWYER, MODE_LABEL } from '@/lib/config.ts';
import { sha256 } from '@/lib/crypto.ts';
import { requireClient } from '@/lib/session.ts';
import { aceptarAviso, cerrarOtrosCelulares, cerrarSesion, cerrarUnCelular } from '../actions';
import { AVISO_FECHA, needsConsent } from '@/lib/privacy.ts';
import { pkDelete } from '../passkey-actions';
import { listPasskeys } from '@/lib/passkeys.ts';
import { PasskeyButton } from '@/components/passkey';
import { IdleGuard, QuickExit } from '@/components/guards';
import { Avance, Icon, I, Nav, StatusTag, TestBanner, fecha } from '@/components/ui';
import { Reloj } from '@/components/cuenta';
import { area, areaDeTema, pestana } from '@/lib/situaciones.ts';
import { partsIn, zoneForState } from '@/lib/schedule.ts';

export default async function Inicio() {
  const { user, raw } = await requireClient();
  const citas = clientAppointments(user.id);
  const proxima = citas.filter((c) => ['confirmada', 'revision_conflicto', 'pendiente_pago'].includes(c.status) && c.startsAt > Date.now() - 3600_000).sort((a, b) => a.startsAt - b.startsAt)[0];
  const pasadas = citas.filter((c) => c !== proxima).slice(0, 5);
  const docs = listDocuments(user.id).length;
  const sesiones = listSessions(user.id);
  const mia = sha256(raw);
  const llaves = listPasskeys(user.id);
  const esteDispositivo = sesiones.find((x) => x.token_hash === mia)?.device;
  const avisoNuevo = needsConsent(user.id);
  const hora = Number(partsIn(Date.now(), zoneForState(user.state)).time.slice(0, 2));
  const saludo = hora < 12 ? 'Buenos días' : hora < 19 ? 'Buenas tardes' : 'Buenas noches';
  const yaActivadaAqui = llaves.some((k) => k.device && k.device === esteDispositivo);
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <header className="cabecera" style={{ paddingTop: 14 }}>
        <span className="folio">Expediente · {user.state}</span>
        <QuickExit />
      </header>
      <section className="seccion" style={{ paddingTop: 8, paddingBottom: 4 }}>
        <h1 className="titular" style={{ fontSize: 34 }}>{saludo}, <em>{user.alias}.</em></h1>
        <p className="entradilla" style={{ fontSize: 15.5, marginTop: 6 }}>{proxima ? 'Tu asunto ya está en marcha. Aquí tienes todo en orden.' : 'Cuando estés listo, tu abogada te escucha. Sin compromiso de contratar nada más.'}</p>
      </section>
      <div className="cuerpo">
        {avisoNuevo && (
          <section className="tarjeta" style={{ borderLeft: '3px solid var(--oro)' }}>
            <h2 className="etq">Actualizamos el aviso de privacidad</h2>
            <p style={{ margin: '6px 0 12px', lineHeight: 1.5 }}>Nueva versión del {AVISO_FECHA}. Léelo antes de continuar; si no estás de acuerdo, puedes pedir la cancelación de tus datos.</p>
            <div className="fila" style={{ gap: 10 }}>
              <Link href="/privacidad" className="btn claro">Leer aviso</Link>
              <form action={aceptarAviso} style={{ flex: 1 }}><button className="btn">Leí y acepto</button></form>
            </div>
          </section>
        )}
        {proxima ? (
          <Link href={proxima.status === 'pendiente_pago' ? `/pago/${proxima.id}` : `/consulta/${proxima.id}`} className="citatorio pestana" style={{ display: 'block', ...pestana(areaDeTema(proxima.topic)) }}>
            <div className="fila" style={{ justifyContent: 'space-between' }}>
              <span className="folio">Próxima consulta{areaDeTema(proxima.topic) && <> · <span style={{ color: area(areaDeTema(proxima.topic)).color }}>{areaDeTema(proxima.topic)}</span></>}</span>
              {proxima.status === 'confirmada' ? <span className="folio fila" style={{ gap: 6, color: 'var(--verde)' }}><span className="envivo" />Confirmada</span> : <StatusTag status={proxima.status} />}
            </div>
            <div className="serif" style={{ fontSize: 24, marginTop: 8, lineHeight: 1.15 }}>{proxima.label}</div>
            <div className="mono" style={{ fontSize: 12, color: '#5A5346', marginTop: 4, textTransform: 'uppercase', letterSpacing: '.05em' }}>{MODE_LABEL[proxima.mode]} · {proxima.duration} min · {LAWYER.name}</div>
            {proxima.status === 'pendiente_pago'
              ? <div className="btn" style={{ marginTop: 14 }}>Terminar mi pago y apartar el horario</div>
              : <Reloj hasta={proxima.startsAt} />}
          </Link>
        ) : (
          <Link href="/agendar" className="btn">Agendar mi consulta</Link>
        )}
        {proxima && (
          <section className="tarjeta">
            <h2 className="etq">Avance de tu asunto</h2>
            <Avance status={proxima.status} />
          </section>
        )}
        <nav className="renglones" aria-label="Accesos">
          {([['/documentos/subir', 'Subir documento', 'Tus fotos se vuelven PDF'], ['/documentos', 'Mis documentos', `${docs} guardado${docs === 1 ? '' : 's'}, cifrados`], ['/mensajes', 'Mensajes', 'Escríbele a tu abogada'], ['/agendar', proxima ? 'Agendar otra consulta' : 'Ver horarios', 'Elige día y hora']] as const).map(([href, t, d], i) => (
            <Link key={href} href={href} className="renglon">
              <span className="num">{String(i + 1).padStart(2, '0')}</span>
              <span style={{ flex: 1 }}><b style={{ fontWeight: 600 }}>{t}</b><span className="ayuda" style={{ display: 'block', margin: 0 }}>{d}</span></span>
              <span className="flecha" aria-hidden>→</span>
            </Link>
          ))}
        </nav>
        {pasadas.length > 0 && (
          <section className="tarjeta">
            <h2 className="etq">Tus consultas</h2>
            <div className="lista">
              {pasadas.map((c) => (
                <Link key={c.id} href={c.status === 'pendiente_pago' ? `/pago/${c.id}` : `/consulta/${c.id}`} className="fila" style={{ justifyContent: 'space-between' }}>
                  <span>{c.label}</span><StatusTag status={c.status} />
                </Link>
              ))}
            </div>
          </section>
        )}
        <section className="tarjeta">
          <h2 className="etq">Seguridad</h2>
          <div className="lista">
            {sesiones.map((s) => (
              <div key={s.token_hash} className="fila" style={{ justifyContent: 'space-between' }}>
                <div><div style={{ fontWeight: 600 }}>{s.device ?? 'Dispositivo'}</div><div className="ayuda">{s.token_hash === mia ? 'Este celular' : 'Último uso ' + fecha(s.last_seen)}</div></div>
                {s.token_hash !== mia && <form action={cerrarUnCelular}><input type="hidden" name="h" value={s.token_hash} /><button className="btn chico peligro">Cerrar</button></form>}
              </div>
            ))}
            {llaves.map((k) => (
              <div key={k.id} className="fila" style={{ justifyContent: 'space-between' }}>
                <div><div style={{ fontWeight: 600 }}>Huella o cara · {k.device ?? 'celular'}</div><div className="ayuda">{k.last_used ? 'Último uso ' + fecha(k.last_used) : 'Activada ' + fecha(k.created_at)}</div></div>
                <form action={pkDelete}><input type="hidden" name="id" value={k.id} /><button className="btn chico peligro">Quitar</button></form>
              </div>
            ))}
            <Link href="/pin" className="fila"><Icon d={I.lock} size={18} />Cambiar mi PIN</Link>
            <Link href="/mis-datos" className="fila"><Icon d={I.doc} size={18} />Mis datos y privacidad</Link>
          </div>
          {!yaActivadaAqui && <div style={{ marginTop: 8 }}><PasskeyButton mode="activar" next="/inicio">{llaves.length ? 'Activar en este celular' : 'Activar huella o cara'}</PasskeyButton></div>}
          {sesiones.length > 1 && <form action={cerrarOtrosCelulares} style={{ marginTop: 8 }}><button className="btn sec">Cerrar sesión en los otros celulares</button></form>}
        </section>
        <form action={cerrarSesion}><button className="btn sec">Cerrar sesión</button></form>
      </div>
      <Nav at="inicio" />
    </main>
  );
}
