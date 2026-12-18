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
      <section className="hero grabado" style={{ paddingBottom: 26 }}>
        <div className="fila" style={{ justifyContent: 'space-between' }}>
          <span style={{ fontSize: 13, opacity: 0.85 }}>{user.state}</span>
          <QuickExit />
        </div>
        <p style={{ margin: '14px 0 0', color: '#D8B868', fontSize: 14 }}>{saludo},</p>
        <h1 style={{ marginTop: 2 }}>{user.alias}</h1>
        <p style={{ margin: '6px 0 0', opacity: 0.85, fontSize: 14 }}>{proxima ? 'Tu asunto ya está en marcha.' : 'Estás a un paso de resolver tu duda.'}</p>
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
          <Link href={proxima.status === 'pendiente_pago' ? `/pago/${proxima.id}` : `/consulta/${proxima.id}`} className="boleto tocable" style={{ display: 'block', color: '#fff' }}>
            <div className="fila" style={{ justifyContent: 'space-between' }}>
              <span style={{ color: '#D8B868', fontSize: 11, letterSpacing: 2, fontWeight: 600, textTransform: 'uppercase' }}>Próxima consulta</span>
              <span className="fila" style={{ gap: 6, fontSize: 12, whiteSpace: 'nowrap' }}>{proxima.status === 'confirmada' && <span className="envivo" />}{MODE_LABEL[proxima.mode]} · {proxima.duration} min</span>
            </div>
            <div className="serif" style={{ fontSize: 23, marginTop: 10 }}>{proxima.label}</div>
            <div style={{ fontSize: 13, opacity: 0.8 }}>Con {LAWYER.name}</div>
            {proxima.status === 'pendiente_pago'
              ? <div className="btn oro" style={{ marginTop: 14 }}>Terminar mi pago y apartar el horario</div>
              : <Reloj hasta={proxima.startsAt} />}
          </Link>
        ) : (
          <section className="tarjeta" style={{ textAlign: 'center' }}>
            <span className="icono oro" style={{ margin: '0 auto', width: 52, height: 52 }}><Icon d={I.scale} size={26} /></span>
            <div className="serif" style={{ fontSize: 22, marginTop: 10 }}>Habla con tu abogada esta semana</div>
            <p className="ayuda" style={{ margin: '4px 0 14px' }}>Elige tema, día y hora. Al terminar te llevas un resumen por escrito.</p>
            <Link href="/agendar" className="btn oro brilla">Agendar mi consulta</Link>
          </section>
        )}
        {proxima && (
          <section className="tarjeta">
            <h2 className="etq">Avance de tu asunto</h2>
            <Avance status={proxima.status} />
          </section>
        )}
        <div className="rejilla2 entra">
          {([['/documentos/subir', I.plus, 'Subir documento', 'Se vuelve PDF solo', 'vino'], ['/documentos', I.folder, 'Mis documentos', `${docs} guardado${docs === 1 ? '' : 's'}`, 'oro'], ['/mensajes', I.chat, 'Mensajes', 'Con tu abogada', 'azul'], ['/agendar', I.cal, 'Otra consulta', 'Elige día y hora', 'verde']] as const).map(([href, ic, t, d, tono]) => (
            <Link key={href} href={href} className="tarjeta tocable" style={{ display: 'block' }}>
              <span className={`icono ${tono}`}><Icon d={ic} /></span>
              <div style={{ fontWeight: 600, marginTop: 10 }}>{t}</div>
              <div className="ayuda" style={{ margin: 0 }}>{d}</div>
            </Link>
          ))}
        </div>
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
