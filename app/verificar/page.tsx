import { redirect } from 'next/navigation';
import { one } from '@/lib/db.ts';
import { isTestMode } from '@/lib/providers/sms.ts';
import { readPending } from '@/lib/session.ts';
import { reenviarCodigo, verificarCodigo } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';

export default async function Verificar() {
  const p = await readPending();
  if (!p) redirect('/entrar');
  // Solo en modo de prueba: muestra el último SMS «enviado» a este número.
  const prueba = isTestMode() ? one<{ body: string }>('SELECT body FROM test_outbox WHERE to_hint = ? ORDER BY id DESC LIMIT 1', '••' + p.phone.slice(-4)) : undefined;
  return (
    <main className="app">
      <TestBanner />
      <Top title="Escribe el código" sub={p.state ? 'Paso 2 de 3' : undefined} back={p.state ? '/registro' : '/entrar'} />
      <div className="cuerpo">
        <p style={{ margin: 0, lineHeight: 1.5 }}>Te lo mandamos por SMS al celular que termina en <b>{p.phone.slice(-4)}</b>. Vence en 5 minutos.</p>
        {prueba && <div className="nota oro">SMS de prueba: {prueba.body}</div>}
        <ActionForm action={verificarCodigo}>
          <div className="campo">
            <label htmlFor="codigo">Código de 6 números</label>
            <input id="codigo" name="codigo" className="input" inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required
              style={{ fontSize: 26, letterSpacing: 10, textAlign: 'center', height: 60 }} />
          </div>
          <Submit>Continuar</Submit>
        </ActionForm>
        <ActionForm action={reenviarCodigo}><Submit className="btn sec">Mandarme otro código</Submit></ActionForm>
      </div>
    </main>
  );
}
