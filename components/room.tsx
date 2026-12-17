'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';

// Sala de prueba: muestra la cámara y el micrófono propios. Con el proveedor real de video
// aquí se conecta la sala cifrada de la consulta.
export function Room({ title, audioOnly, exitTo }: { title: string; audioOnly: boolean; exitTo: string }) {
  const v = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);
  const [err, setErr] = useState('');
  const [mic, setMic] = useState(true);
  const [cam, setCam] = useState(!audioOnly);
  const router = useRouter();
  useEffect(() => {
    navigator.mediaDevices?.getUserMedia({ audio: true, video: !audioOnly })
      .then((s) => { stream.current = s; if (v.current) v.current.srcObject = s; })
      .catch(() => setErr('No pudimos usar tu cámara o micrófono. Revisa los permisos del navegador.'));
    return () => stream.current?.getTracks().forEach((t) => t.stop());
  }, [audioOnly]);
  const toggle = (kind: 'audio' | 'video', on: boolean) => stream.current?.getTracks().filter((t) => t.kind === kind).forEach((t) => { t.enabled = on; });
  return (
    <main className="app oscuro" style={{ padding: 16, gap: 14 }}>
      <div style={{ fontSize: 13, opacity: 0.85 }}>{title}</div>
      <div style={{ flex: 1, minHeight: 360, background: '#1E070D', borderRadius: 8, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ opacity: 0.75, textAlign: 'center', padding: 20 }}>{err || 'Esperando a que entre la otra persona…'}<br /><span style={{ fontSize: 12 }}>Modo de prueba: solo ves tu cámara.</span></p>
        {!audioOnly && <video ref={v} autoPlay playsInline muted style={{ position: 'absolute', right: 10, bottom: 10, width: 120, borderRadius: 6, border: '2px solid #A8832F', background: '#000' }} />}
      </div>
      <div className="fila" style={{ justifyContent: 'center', gap: 10 }}>
        <button className="btn chico sec" onClick={() => { toggle('audio', !mic); setMic(!mic); }}>{mic ? 'Silenciar' : 'Activar micrófono'}</button>
        {!audioOnly && <button className="btn chico sec" onClick={() => { toggle('video', !cam); setCam(!cam); }}>{cam ? 'Apagar cámara' : 'Prender cámara'}</button>}
        <button className="btn chico" style={{ background: '#B3261E' }} onClick={() => { stream.current?.getTracks().forEach((t) => t.stop()); router.replace(exitTo); }}>Colgar</button>
      </div>
      <p style={{ fontSize: 12, opacity: 0.7, textAlign: 'center', margin: 0 }}>La consulta no se graba.</p>
    </main>
  );
}
