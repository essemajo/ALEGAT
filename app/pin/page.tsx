import { redirect } from 'next/navigation';
import { readSession } from '@/lib/auth.ts';
import { CLIENT_COOKIE, rawCookie } from '@/lib/session.ts';
import { guardarPin } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';

export default async function Pin() {
  const s = readSession(await rawCookie(CLIENT_COOKIE));
  if (s.status === 'none') redirect('/entrar');
  if (s.status === 'locked') redirect('/bloqueo');
  const pinProps = { className: 'input', type: 'password', inputMode: 'numeric' as const, pattern: '\\d{4}', maxLength: 4, required: true, autoComplete: 'off', style: { fontSize: 26, letterSpacing: 14, textAlign: 'center' as const, height: 60 } };
  return (
    <main className="app">
      <TestBanner />
      <Top title="Crea tu PIN" sub="Paso 3 de 3" />
      <div className="cuerpo">
        <p style={{ margin: 0, lineHeight: 1.5 }}>Si dejas la app 5 minutos sin usar, se bloquea y te pide este PIN. Así nadie que tome tu celular ve tu caso.</p>
        <ActionForm action={guardarPin}>
          <div className="campo"><label htmlFor="pin">PIN de 4 números</label><input id="pin" name="pin" {...pinProps} /></div>
          <div className="campo"><label htmlFor="pin2">Repite tu PIN</label><input id="pin2" name="pin2" {...pinProps} /></div>
          <span className="ayuda">No uses 1234 ni números repetidos. Si fallas 5 veces la app se bloquea 15 minutos.</span>
          <Submit>Guardar PIN</Submit>
        </ActionForm>
      </div>
    </main>
  );
}
