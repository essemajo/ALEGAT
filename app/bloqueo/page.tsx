import Link from 'next/link';
import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { desbloquear } from '../actions';
import { hasPasskey } from '@/lib/passkeys.ts';
import { PasskeyButton } from '@/components/passkey';
import { ActionForm, Submit } from '@/components/forms';
import { Icon, I } from '@/components/ui';

export default async function Bloqueo() {
  const s = readSession(await rawCookie(CLIENT_COOKIE), Date.now(), false);
  if (s.status === 'none') redirect('/entrar');
  if (s.status === 'ok') redirect('/inicio');
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 20 }}>
      <div style={{ textAlign: 'center' }}>
        <Icon d={I.lock} size={40} />
        <h1 className="serif" style={{ fontSize: 32, margin: '10px 0 6px' }}>App bloqueada</h1>
        <p style={{ opacity: 0.85, margin: 0 }}>{hasPasskey(s.user.id) ? 'Usa tu huella o cara, o escribe tu PIN.' : 'Escribe tu PIN para entrar.'}</p>
      </div>
      {hasPasskey(s.user.id) && <PasskeyButton mode="desbloquear" next="/inicio" className="btn claro">Usar huella o cara</PasskeyButton>}
      <ActionForm action={desbloquear}>
        <input name="pin" aria-label="PIN" type="password" inputMode="numeric" pattern="\d{4}" maxLength={4} required autoComplete="off"
          className="input" style={{ fontSize: 30, letterSpacing: 18, textAlign: 'center', height: 64, background: '#fff', color: '#14181F' }} />
        <Submit className="btn claro">Entrar</Submit>
      </ActionForm>
      <p style={{ fontSize: 13, opacity: 0.8, textAlign: 'center', lineHeight: 1.5 }}>
        Si fallas 5 veces se bloquea 15 minutos.<br />¿Olvidaste tu PIN? <Link href="/entrar" style={{ textDecoration: 'underline' }}>Entra de nuevo con un código por correo</Link>.
      </p>
    </main>
  );
}
