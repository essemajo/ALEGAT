import Link from 'next/link';
import { altaAbogada } from '../../actions';
import { ActionForm, Submit } from '@/components/forms';
import { Marca, Nombre } from '@/components/logo';
import { setupState } from '@/lib/setup.ts';

export const dynamic = 'force-dynamic';

export default function AltaAbogada() {
  const st = setupState();
  return (
    <main className="app oscuro" style={{ justifyContent: 'center', padding: 24, gap: 20 }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center' }}><Marca size={84} letra="#FFFFFF" oro="#C9A24A" fondo="#3B0F1A" lamina /></div>
        <div style={{ marginTop: 6 }}><Nombre size={24} color="#FFFFFF" /></div>
        <div style={{ marginTop: 8, fontSize: 12, letterSpacing: 3, color: '#C9A24A', fontWeight: 600 }}>ALTA DE LA ABOGADA</div>
      </div>
      <div className="tarjeta" style={{ color: 'var(--tinta)' }}>
        {st === 'hecha' && <p style={{ margin: 0 }}>La cuenta de la abogada ya existe. <Link href="/panel/entrar">Entrar al panel</Link></p>}
        {st === 'sin-codigo' && <p style={{ margin: 0 }}>Para crear la cuenta, primero agrega en el servidor la variable <b>SETUP_CODE</b> con un código de al menos 12 caracteres.</p>}
        {st === 'lista' && (
          <ActionForm action={altaAbogada}>
            <div className="campo"><label htmlFor="codigo">Código de alta</label><input id="codigo" name="codigo" type="password" className="input" autoComplete="off" required /></div>
            <div className="campo"><label htmlFor="nombre">Nombre como aparecerá</label><input id="nombre" name="nombre" className="input" placeholder="Lic. Ana Pérez" required /></div>
            <div className="campo"><label htmlFor="correo">Correo de la abogada</label><input id="correo" name="correo" type="email" className="input" autoComplete="username" required /></div>
            <div className="campo"><label htmlFor="contrasena">Contraseña (12 o más caracteres)</label><input id="contrasena" name="contrasena" type="password" className="input" autoComplete="new-password" minLength={12} required /></div>
            <div className="campo"><label htmlFor="repetir">Repite la contraseña</label><input id="repetir" name="repetir" type="password" className="input" autoComplete="new-password" minLength={12} required /></div>
            <Submit>Crear cuenta</Submit>
          </ActionForm>
        )}
      </div>
      {st === 'lista' && <p style={{ fontSize: 13, opacity: 0.8, textAlign: 'center', margin: 0 }}>Esta página funciona una sola vez. Después se cierra sola.</p>}
    </main>
  );
}
