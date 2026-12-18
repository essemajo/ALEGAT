import Link from 'next/link';
import { ALL_STATES } from '@/lib/config.ts';
import { empezarRegistro } from '../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Top, TestBanner } from '@/components/ui';
import { aviso } from '@/lib/privacy.ts';

export default function Registro() {
  const a = aviso();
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
          <section className="nota" style={{ fontSize: 13, lineHeight: 1.5 }} aria-label="Aviso de privacidad simplificado">
            <b>Aviso de privacidad simplificado.</b> {a.responsable}, con domicilio en {a.domicilio}, es responsable de tus datos.
            Usamos tu correo, estado, nombre (opcional), lo que cuentes de tu caso y tus documentos para <b>agendar, dar y cobrar tu consulta legal y revisar conflictos de interés</b>.
            Tu caso puede incluir <b>datos sensibles</b> (salud, vida íntima, creencias, origen) y <b>patrimoniales</b> (bienes, deudas, ingresos).
            Solo con tu permiso: <b>promociones</b>. Puedes limitar el uso de tus datos con la consulta anónima, borrando tus documentos o desde «Mis datos».
            Lee el <Link href="/privacidad" style={{ textDecoration: 'underline' }}>aviso de privacidad integral</Link>.
          </section>
          <label className="fila ayuda" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="aviso" required style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>Leí el <Link href="/privacidad" style={{ textDecoration: 'underline' }}>aviso de privacidad integral</Link> y acepto los <Link href="/privacidad#terminos" style={{ textDecoration: 'underline' }}>términos</Link>.</span>
          </label>
          <label className="fila ayuda" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="sensibles" required style={{ width: 20, height: 20, marginTop: 2 }} />
            <span><b>Doy mi consentimiento expreso</b> para que se traten mis datos personales <b>sensibles y patrimoniales</b> que comparta en mi caso, solo para mi asesoría legal. Lo confirmo con el código que llegará a mi correo.</span>
          </label>
          <label className="fila ayuda" style={{ alignItems: 'flex-start' }}>
            <input type="checkbox" name="promos" style={{ width: 20, height: 20, marginTop: 2 }} />
            <span>Quiero recibir promociones (opcional). Puedo quitarlo cuando quiera.</span>
          </label>
          <Submit>Mandarme el código</Submit>
        </ActionForm>
      </div>
    </main>
  );
}
