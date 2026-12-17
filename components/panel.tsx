import Link from 'next/link';
import type { ReactNode } from 'react';
import { salirAbogada } from '@/app/actions';
import { IdleGuard } from './guards';
import { Icon, I, TestBanner } from './ui';

export function PanelShell({ title, back, children }: { title: string; back?: string; children: ReactNode }) {
  return (
    <main className="app">
      <IdleGuard to="/panel/entrar" />
      <TestBanner />
      <header className="hero" style={{ paddingTop: 14, paddingBottom: 14 }}>
        <div className="fila" style={{ justifyContent: 'space-between' }}>
          {back ? <Link href={back} className="atras" aria-label="Regresar" style={{ marginLeft: -12 }}><Icon d={I.back} /></Link> : <span className="serif" style={{ fontSize: 18 }}>Alegato · Panel</span>}
          <form action={salirAbogada}><button className="btn chico claro" style={{ height: 34 }}>Salir</button></form>
        </div>
        <h1 style={{ marginTop: 6 }}>{title}</h1>
        <div style={{ fontSize: 12, opacity: 0.8, marginTop: 4 }}>La sesión se cierra tras 5 min sin uso · descargas con marca de agua</div>
      </header>
      <div className="cuerpo">{children}</div>
    </main>
  );
}
