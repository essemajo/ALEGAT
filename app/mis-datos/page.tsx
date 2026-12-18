import Link from 'next/link';
import { readIdentity } from '@/lib/auth.ts';
import { clientAppointments, listDocuments } from '@/lib/cases.ts';
import { one } from '@/lib/db.ts';
import { AVISO_FECHA, aviso } from '@/lib/privacy.ts';
import { requireClient } from '@/lib/session.ts';
import { cambiarPromos } from '../actions';
import { IdleGuard } from '@/components/guards';
import { Top, fecha } from '@/components/ui';

export const dynamic = 'force-dynamic';

// Derecho de acceso dentro de la app, control de promociones y cómo ejercer los derechos ARCO.
export default async function MisDatos() {
  const { user } = await requireClient();
  const id = readIdentity(user.id);
  const u = one<{ marketing: number; consent_at: number | null; consent_version: string | null; sensitive_consent_at: number | null; created_at: number }>(
    'SELECT marketing, consent_at, consent_version, sensitive_consent_at, created_at FROM users WHERE id = ?', user.id)!;
  const citas = clientAppointments(user.id).length;
  const docs = listDocuments(user.id).length;
  const a = aviso();
  const asunto = encodeURIComponent(`Derechos ARCO · ${user.alias}`);
  const fila = (k: string, v: React.ReactNode) => (
    <div className="fila" style={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}><span className="ayuda">{k}</span><span style={{ textAlign: 'right', fontWeight: 600 }}>{v}</span></div>
  );
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <Top title="Mis datos" sub="Privacidad" back="/inicio" />
      <div className="cuerpo">
        <section className="tarjeta lista">
          <h2 className="etq">Lo que guardamos de ti</h2>
          {fila('Correo', id?.email ?? '—')}
          {fila('Nombre', id?.name ?? 'No lo diste')}
          {fila('Estado', user.state ?? '—')}
          {fila('Alias que ve la abogada', user.alias)}
          {fila('Consultas', citas)}
          {fila('Documentos', <Link href="/documentos">{docs} · ver y borrar</Link>)}
          {fila('Quién vio tu expediente', <Link href="/documentos">Ver registro</Link>)}
          {fila('Cuenta creada', fecha(u.created_at))}
        </section>
        <section className="tarjeta lista">
          <h2 className="etq">Tus consentimientos</h2>
          {fila('Aviso de privacidad', u.consent_at ? `Aceptado ${fecha(u.consent_at)}` : 'Pendiente')}
          {fila('Datos sensibles y patrimoniales', u.sensitive_consent_at ? `Consentimiento expreso ${fecha(u.sensitive_consent_at)}` : 'Pendiente')}
          <div className="fila" style={{ justifyContent: 'space-between' }}>
            <span className="ayuda">Promociones</span>
            <form action={cambiarPromos}>
              <input type="hidden" name="on" value={u.marketing ? '0' : '1'} />
              <button className="btn chico">{u.marketing ? 'Activadas · quitar' : 'Desactivadas · activar'}</button>
            </form>
          </div>
          <p className="ayuda" style={{ margin: 0 }}>Versión vigente del aviso: {AVISO_FECHA}. <Link href="/privacidad">Leer aviso</Link></p>
        </section>
        <section className="tarjeta">
          <h2 className="etq">Corregir, borrar u oponerte</h2>
          <p style={{ margin: '6px 0 12px', lineHeight: 1.5 }}>Escríbenos para pedir acceso, rectificación, cancelación u oposición (derechos ARCO), o para revocar tu consentimiento. Es gratis y respondemos en máximo 20 días.</p>
          <a className="btn claro" href={`mailto:${a.correo}?subject=${asunto}`}>Escribir a {a.correo}</a>
          <p className="ayuda" style={{ margin: '10px 0 0' }}><Link href="/privacidad#arco">Qué debe llevar tu solicitud</Link></p>
        </section>
      </div>
    </main>
  );
}
