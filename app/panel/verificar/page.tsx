import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { LAWYER_COOKIE, rawCookie } from '@/lib/session.ts';
import { verificarAbogada } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';

export default async function VerificarAbogada() {
  const s = readSession(await rawCookie(LAWYER_COOKIE), Date.now(), false);
  if (s.status === 'none') redirect('/panel/entrar');
  if (s.status === 'ok') redirect('/panel');
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 20 }}>
      <h1 className="serif" style={{ fontSize: 30, margin: 0, textAlign: 'center' }}>Código de verificación</h1>
      <p style={{ textAlign: 'center', opacity: 0.85, margin: 0 }}>Abre tu app de autenticación y escribe los 6 números.</p>
      <div className="tarjeta" style={{ color: 'var(--tinta)' }}>
        <ActionForm action={verificarAbogada}>
          <input name="codigo" aria-label="Código" className="input" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required autoFocus
            style={{ fontSize: 26, letterSpacing: 10, textAlign: 'center', height: 60 }} />
          <Submit>Entrar</Submit>
        </ActionForm>
      </div>
      <p style={{ fontSize: 13, opacity: 0.8, textAlign: 'center' }}>¿Perdiste tu celular? Pide al responsable técnico que reinicie tu acceso.</p>
    </main>
  );
}
