'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { browserSupportsWebAuthn, platformAuthenticatorIsAvailable, startAuthentication, startRegistration } from '@simplewebauthn/browser';
import { pkLoginFinish, pkLoginStart, pkRegisterFinish, pkRegisterStart, pkUnlockFinish, pkUnlockStart } from '@/app/passkey-actions';

const FP = 'M12 11v3|M8.5 8.5a5 5 0 0 1 8.5 3.5c0 2-.3 4-1 6|M7 12c0 3-.5 5-1.5 7|M12 4a8 8 0 0 1 8 8c0 1.5-.1 3-.4 4.4|M4.3 9A8 8 0 0 1 9 4.6|M9.5 21c1-2 1.6-4.4 1.6-7';

// Un botón para activar, desbloquear o entrar con huella o cara. Si el celular no lo permite, no se muestra.
export function PasskeyButton({ mode, next, className = 'btn sec', children }: {
  mode: 'activar' | 'desbloquear' | 'entrar'; next: string; className?: string; children: React.ReactNode;
}) {
  const router = useRouter();
  const [ok, setOk] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!browserSupportsWebAuthn()) return;
    if (mode === 'activar') platformAuthenticatorIsAvailable().then(setOk);
    else setOk(true);
  }, [mode]);
  if (!ok) return null;

  async function go() {
    setBusy(true); setError('');
    try {
      if (mode === 'activar') {
        const o = await pkRegisterStart(); if (!o.ok) throw new Error(o.error);
        const r = await pkRegisterFinish(await startRegistration({ optionsJSON: o.data! }));
        if (!r.ok) throw new Error(r.error);
      } else {
        const start = mode === 'desbloquear' ? pkUnlockStart : pkLoginStart;
        const finish = mode === 'desbloquear' ? pkUnlockFinish : pkLoginFinish;
        const o = await start(); if (!o.ok) throw new Error(o.error);
        const r = await finish(await startAuthentication({ optionsJSON: o.data! }));
        if (!r.ok) throw new Error(r.error);
      }
      router.replace(next);
      router.refresh();
    } catch (e) {
      const name = e instanceof Error ? e.name : '';
      if (name === 'NotAllowedError' || name === 'AbortError') setError('Se canceló o no se reconoció. Intenta de nuevo.');
      else if (name === 'InvalidStateError') setError('Este celular ya tiene la huella o cara activada.');
      else setError(e instanceof Error && e.message ? e.message : 'No se pudo. Intenta de nuevo.');
      setBusy(false);
    }
  }
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <button type="button" className={className} onClick={go} disabled={busy}>
        <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden>{FP.split('|').map((d) => <path key={d} d={d} />)}</svg>
        {busy ? 'Esperando…' : children}
      </button>
      {error && <p className="error" role="alert" style={{ margin: 0, textAlign: 'center' }}>{error}</p>}
    </div>
  );
}
