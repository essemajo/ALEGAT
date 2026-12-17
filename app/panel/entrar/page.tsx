import { entrarAbogada } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Icon, I } from '@/components/ui';

export default function EntrarAbogada() {
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 20 }}>
      <div style={{ textAlign: 'center' }}><Icon d={I.scale} size={36} /><h1 className="serif" style={{ fontSize: 30, margin: '8px 0 0' }}>Alegato · Abogada</h1></div>
      <div className="tarjeta" style={{ color: 'var(--tinta)' }}>
        <ActionForm action={entrarAbogada}>
          <div className="campo"><label htmlFor="correo">Correo</label><input id="correo" name="correo" type="email" className="input" autoComplete="username" required /></div>
          <div className="campo"><label htmlFor="contrasena">Contraseña</label><input id="contrasena" name="contrasena" type="password" className="input" autoComplete="current-password" required /></div>
          <Submit>Continuar</Submit>
        </ActionForm>
      </div>
      <p style={{ fontSize: 13, opacity: 0.8, textAlign: 'center' }}>Después te pedimos el código de tu app de autenticación.</p>
    </main>
  );
}
