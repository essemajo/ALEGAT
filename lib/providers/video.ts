// Proveedor de videollamadas. En modo de prueba la sala es una página propia que solo
// muestra la cámara local; el proveedor real dará una sala cifrada por consulta.
export interface VideoProvider {
  name: string;
  roomFor(appointmentId: string): { kind: 'prueba' } | { kind: 'externa'; url: string };
}
const testProvider: VideoProvider = { name: 'prueba', roomFor: () => ({ kind: 'prueba' }) };

export function video(): VideoProvider {
  const p = process.env.VIDEO_PROVIDER || 'prueba';
  if (p === 'prueba') return testProvider;
  throw new Error(`Proveedor de video «${p}» no configurado todavía.`);
}
