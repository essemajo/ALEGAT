import { messages } from '@/lib/cases.ts';
import { LAWYER } from '@/lib/config.ts';
import { requireClient } from '@/lib/session.ts';
import { enviarMensaje } from '../actions';
import { Chat } from '@/components/chat';
import { IdleGuard } from '@/components/guards';
import { Nav, Top, TestBanner } from '@/components/ui';

export default async function Mensajes() {
  const { user } = await requireClient();
  return (
    <main className="app">
      <IdleGuard to="/bloqueo" lock />
      <TestBanner />
      <Top title="Mensajes" sub={`Con ${LAWYER.name} · cifrados`} />
      <div className="cuerpo">
        <div className="nota oro">Tu abogada contesta en horario de oficina. Una consulta nueva se agenda aparte.</div>
        <Chat items={messages(user.id)} me="client" send={enviarMensaje} />
      </div>
      <Nav at="mensajes" />
    </main>
  );
}
