'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { bloquearAhora } from '@/app/actions';

// Tras 5 minutos sin tocar la pantalla: el cliente va a la pantalla de PIN y la abogada sale.
export function IdleGuard({ to, minutes = 5, lock = false }: { to: string; minutes?: number; lock?: boolean }) {
  const router = useRouter();
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const reset = () => { clearTimeout(t); t = setTimeout(async () => { if (lock) await bloquearAhora(); router.replace(to); }, minutes * 60_000); };
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart'] as const;
    evs.forEach((e) => window.addEventListener(e, reset, { passive: true }));
    reset();
    return () => { clearTimeout(t); evs.forEach((e) => window.removeEventListener(e, reset)); };
  }, [router, to, minutes, lock]);
  return null;
}

// Salida rápida: bloquea la sesión y reemplaza la página por un sitio neutro, sin dejar rastro en «atrás».
export function QuickExit() {
  return (
    <button type="button" className="atras" aria-label="Salida rápida" title="Salida rápida"
      style={{ background: '#fff', border: '1.5px solid #E4DED1', color: '#7A2230', cursor: 'pointer' }}
      onClick={async () => { try { await bloquearAhora(); } finally { location.replace('https://www.google.com.mx/search?q=clima'); } }}>
      <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
    </button>
  );
}
