import Link from 'next/link';
import { ALL_STATES } from '@/lib/config.ts';
import { empezarRegistro } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';

export default function Registro() {
  return (
    <main className="app">
      <TestBanner />
      <Top title="Crear cuenta" sub="Paso 1 de 3" back="/" />
      <div className="cuerpo">
        <ActionForm action={empezarRegistro}>
          <div className="campo">
            <label htmlFor="correo">Tu correo</label>
            <input id="correo" name="correo" type="email" className="input" inputMode="email" autoComplete="email" placeholder="tu@correo.com" required maxLength={254} />
            <span className="ayuda">Te mandamos un código para entrar. Puede ser cualquier correo; se guarda cifrado y tu abogada no lo ve.</span>
          </div>
          <div className="campo">
            <label htmlFor="estado">Estado donde vives</label>
            <select id="estado" name="estado" className="input" required defaultValue="">
              <option value="" disabled>Elige tu estado</option>
              {ALL_STATES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="campo">
            <label htmlFor="nombre">Tu nombre (opcional)</label>
            <input id="nombre" name="nombre" className="input" autoComplete="given-name" maxLength={60} placeholder="Puedes dejarlo vacío" />
            <span className="ayuda">Si lo dejas vacío te llamaremos «Cliente» y un número. Se guarda cifrado.</span>
          </div>
          <label className="fila ayuda" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="aviso" required style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>Leí y acepto el <Link href="/privacidad" style={{ textDecoration: 'underline' }}>aviso de privacidad y los términos</Link>. Entiendo que mis documentos los verá solo mi abogada.</span>
          </label>
          <label className="fila ayuda" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="promos" style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>Quiero recibir promociones (opcional).</span>
          </label>
          <Submit>Mandarme el código</Submit>
        </ActionForm>
      </div>
    </main>
  );
}
