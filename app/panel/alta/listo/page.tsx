import { cookies } from 'next/headers';
import Link from 'next/link';
import QRCode from 'qrcode';
import { comprobarAlta } from '../../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { decrypt } from '@/lib/crypto.ts';
import { otpauthUrl } from '@/lib/totp.ts';

export const dynamic = 'force-dynamic';

export default async function AltaLista() {
  const c = (await cookies()).get('ampara_alta')?.value;
  let data: { secret: string; email: string } | null = null;
  try { data = c ? JSON.parse(decrypt(c, 'alta')) : null; } catch { data = null; }
  const qr = data ? await QRCode.toString(otpauthUrl(data.secret, data.email), { type: 'svg', margin: 1, color: { dark: '#14181F', light: '#FFFFFF' } }) : '';
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 18 }}>
      <h1 className="serif" style={{ textAlign: 'center', margin: 0, fontSize: 28 }}>Cuenta creada</h1>
      <div className="tarjeta" style={{ color: 'var(--tinta)', display: 'flex', flexDirection: 'column', gap: 14 }}>
        {!data ? (
          <p style={{ margin: 0 }}>Esta página ya expiró. <Link href="/panel/entrar">Entrar al panel</Link></p>
        ) : (
          <>
            <p style={{ margin: 0, lineHeight: 1.5 }}>Abre <b>Google Authenticator</b> (o Authy, o Microsoft Authenticator) en el celular de la abogada, toca <b>+</b> y escanea este código:</p>
            <div style={{ width: 210, margin: '0 auto' }} dangerouslySetInnerHTML={{ __html: qr }} />
            <details><summary style={{ fontSize: 13, cursor: 'pointer' }}>No puedo escanear: escribir la clave a mano</summary>
              <p style={{ fontFamily: 'ui-monospace, monospace', fontSize: 15, wordBreak: 'break-all', margin: '8px 0 0' }}>{data.secret}</p></details>
            <ActionForm action={comprobarAlta}>
              <div className="campo"><label htmlFor="codigo">Escribe el código de 6 números que aparece</label><input id="codigo" name="codigo" inputMode="numeric" pattern="[0-9]{6}" maxLength={6} className="input" autoComplete="one-time-code" required /></div>
              <Submit>Comprobar y terminar</Submit>
            </ActionForm>
          </>
        )}
      </div>
      <p style={{ fontSize: 13, opacity: 0.8, textAlign: 'center', margin: 0 }}>Esta clave no se vuelve a mostrar. Guárdala en un lugar seguro como respaldo.</p>
    </main>
  );
}
