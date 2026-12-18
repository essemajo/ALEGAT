import Link from 'next/link';
import { empezarEntrada } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { PasskeyButton } from '@/components/passkey';
import { Top, TestBanner } from '@/components/ui';

export default function Entrar() {
  return (
    <main className="app">
      <TestBanner />
      <Top title="Entrar" back="/" />
      <div className="cuerpo">
        <PasskeyButton mode="entrar" next="/inicio" className="btn">Entrar con huella o cara</PasskeyButton>
        <p className="ayuda" style={{ textAlign: 'center', margin: 0 }}>o con un código a tu correo:</p>
        <ActionForm action={empezarEntrada}>
          <div className="campo">
            <label htmlFor="correo">Tu correo</label>
            <input id="correo" name="correo" type="email" className="input" inputMode="email" autoComplete="email" placeholder="tu@correo.com" required maxLength={254} />
          </div>
          <Submit className="btn sec">Mandarme el código</Submit>
        </ActionForm>
        <p className="ayuda">¿No tienes cuenta? <Link href="/registro" style={{ textDecoration: 'underline', fontWeight: 600 }}>Crea una</Link>.</p>
      </div>
    </main>
  );
}
