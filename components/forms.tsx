'use client';
import { createContext, startTransition, useActionState, useContext, useEffect, useRef, type FormEvent, type ReactNode } from 'react';
import { Icon, I } from './icons';
import { useFormStatus } from 'react-dom';
import type { FormState } from '@/app/actions';

const Busy = createContext(false);

export function ActionForm({ action, children, className, resetOnOk }: {
  action: (s: FormState, f: FormData) => Promise<FormState>; children: ReactNode; className?: string; resetOnOk?: boolean;
}) {
  const [state, formAction, busy] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (resetOnOk && state?.ok) ref.current?.reset(); }, [state, resetOnOk]);
  // Enviamos a mano para que React no borre lo escrito cuando hay un error.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget, (e.nativeEvent as SubmitEvent).submitter);
    startTransition(() => formAction(data));
  };
  return (
    <form ref={ref} action={formAction} onSubmit={onSubmit} className={className} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <Busy.Provider value={busy}>{children}</Busy.Provider>
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      {state?.ok && state.ok !== 'enviado' && <p className="nota verde" role="status">{state.ok}</p>}
    </form>
  );
}

export function Submit({ children, className = 'btn', pending = 'Un momento…' }: { children: ReactNode; className?: string; pending?: string }) {
  const { pending: native } = useFormStatus();
  const busy = useContext(Busy);
  const p = native || busy;
  return <button type="submit" className={className} disabled={p}>{p ? <><span className="balanza-carga" aria-hidden><Icon d={I.scale} size={20} /></span>{pending}</> : children}</button>;
}
