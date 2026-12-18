import Link from 'next/link';
import { requireClient } from '@/lib/session.ts';
import { PasskeyButton } from '@/components/passkey';
import { TestBanner, Top } from '@/components/ui';

export default async function Huella() {
  await requireClient();
  return (
    <main className="app">
      <TestBanner />
      <Top title="Huella o cara" sub="Opcional" />
      <div className="cuerpo">
        <p style={{ margin: 0, lineHeight: 1.55 }}>Desbloquea Alegato con la huella o la cara de tu celular, sin escribir tu PIN ni esperar un código.</p>
        <div className="nota verde">Tu huella y tu cara nunca salen de tu celular: ni Alegato ni tu abogada las ven. El celular solo nos confirma que eres tú.</div>
        <PasskeyButton mode="activar" next="/inicio" className="btn">Activar huella o cara</PasskeyButton>
        <Link href="/inicio" className="btn sec">Ahora no</Link>
        <p className="ayuda">Tu PIN sigue funcionando siempre. Puedes activarla o quitarla después en Inicio → Seguridad.</p>
      </div>
    </main>
  );
}
