'use client';
import { useActionState, useEffect, useRef, type ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import type { FormState } from '@/app/actions';

export function ActionForm({ action, children, className, resetOnOk }: {
  action: (s: FormState, f: FormData) => Promise<FormState>; children: ReactNode; className?: string; resetOnOk?: boolean;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => { if (resetOnOk && state?.ok) ref.current?.reset(); }, [state, resetOnOk]);
  return (
    <form ref={ref} action={formAction} className={className} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {children}
      {state?.error && <p className="error" role="alert">{state.error}</p>}
      {state?.ok && state.ok !== 'enviado' && <p className="nota verde" role="status">{state.ok}</p>}
    </form>
  );
}

export function Submit({ children, className = 'btn', pending = 'Un momento…' }: { children: ReactNode; className?: string; pending?: string }) {
  const { pending: p } = useFormStatus();
  return <button type="submit" className={className} disabled={p}>{p ? pending : children}</button>;
}
