import type { FormState } from '@/app/actions';
import { ActionForm, Submit } from './forms';
import { fecha } from './ui';

export function Chat({ items, me, send, hidden }: {
  items: { id: number; sender: 'client' | 'lawyer'; body: string; at: number }[]; me: 'client' | 'lawyer';
  send: (s: FormState, f: FormData) => Promise<FormState>; hidden?: Record<string, string>;
}) {
  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.length === 0 && <p className="ayuda">Todavía no hay mensajes.</p>}
        {items.map((m) => (
          <div key={m.id} className={`burbuja ${m.sender === me ? 'yo' : 'otro'}`}>
            {m.body}
            <div style={{ fontSize: 12, color: 'var(--suave)', marginTop: 4 }}>{fecha(m.at)}</div>
          </div>
        ))}
      </div>
      <ActionForm action={send} resetOnOk>
        {hidden && Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
        <textarea name="mensaje" className="input" placeholder="Escribe tu mensaje" maxLength={2000} required aria-label="Mensaje" />
        <Submit className="btn">Enviar</Submit>
      </ActionForm>
    </>
  );
}
