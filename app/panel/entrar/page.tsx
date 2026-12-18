import { entrarAbogada } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Marca, Nombre } from '@/components/logo';

export default async function EntrarAbogada({ searchParams }: { searchParams: Promise<{ alta?: string }> }) {
  const { alta } = await searchParams;
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 20 }}>
      <div style={{ textAlign: 'center' }}><div style={{ display: 'flex', justifyContent: 'center' }}><Marca size={104} letra="#FFFFFF" oro="#C9A24A" fondo="#3B0F1A" lamina /></div><div style={{ marginTop: 6 }}><Nombre size={28} color="#FFFFFF" /></div><div style={{ marginTop: 8, fontSize: 12, letterSpacing: 3, color: '#C9A24A', fontWeight: 600 }}>PANEL DE LA ABOGADA</div></div>
      <div className="tarjeta" style={{ color: 'var(--tinta)' }}>
        {alta === '1' && <p className="nota verde" role="status" style={{ marginTop: 0 }}>Listo, la cuenta quedó creada. Ya puedes entrar.</p>}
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
