import Link from 'next/link';
import { empezarEntrada } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';

export default function Entrar() {
  return (
    <main className="app">
      <TestBanner />
      <Top title="Entrar" back="/" />
      <div className="cuerpo">
        <ActionForm action={empezarEntrada}>
          <div className="campo">
            <label htmlFor="celular">Tu celular</label>
            <input id="celular" name="celular" className="input" inputMode="numeric" autoComplete="tel-national" placeholder="10 dígitos" required maxLength={14} />
          </div>
          <Submit>Mandarme el código</Submit>
        </ActionForm>
        <p className="ayuda">¿No tienes cuenta? <Link href="/registro" style={{ textDecoration: 'underline', fontWeight: 600 }}>Crea una</Link>.</p>
      </div>
    </main>
  );
}
