import { redirect } from 'next/navigation';
import { one } from '@/lib/db.ts';
import { mailIsTest, maskEmail } from '@/lib/providers/mail.ts';
import { readPending } from '@/lib/session.ts';
import { reenviarCodigo, verificarCodigo } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';

export default async function Verificar() {
  const p = await readPending();
  if (!p) redirect('/entrar');
  // Solo en modo de prueba: muestra el último correo «enviado» a esta dirección.
  const prueba = mailIsTest() ? one<{ body: string }>('SELECT body FROM test_outbox WHERE to_hint = ? ORDER BY id DESC LIMIT 1', maskEmail(p.email)) : undefined;
  return (
    <main className="app">
      <TestBanner />
      <Top title="Escribe el código" sub={p.state ? 'Paso 2 de 3' : undefined} back={p.state ? '/registro' : '/entrar'} />
      <div className="cuerpo">
        <p style={{ margin: 0, lineHeight: 1.5 }}>Te lo mandamos a <b>{maskEmail(p.email)}</b>. Vence en 5 minutos. Si no lo ves, revisa tu carpeta de spam o «Promociones».</p>
        {prueba && <div className="nota oro">Correo de prueba: {prueba.body.split('\n')[0]}</div>}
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
