import Link from 'next/link';

export function ExternalRoom({ url, title, exitTo }: { url: string; title: string; exitTo: string }) {
  return (
    <main className="app oscuro" style={{ padding: 12, gap: 10, maxWidth: 900 }}>
      <div className="fila" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontSize: 13, opacity: 0.85 }}>{title}</span>
        <Link href={exitTo} className="btn chico claro" style={{ height: 34 }}>Salir</Link>
      </div>
      <iframe src={url} title="Videollamada" allow="camera; microphone; autoplay; display-capture; fullscreen"
        style={{ flex: 1, minHeight: '78dvh', width: '100%', border: 0, borderRadius: 8, background: '#000' }} />
      <p style={{ fontSize: 12, opacity: 0.7, textAlign: 'center', margin: 0 }}>Sala privada solo para esta consulta. No se graba.</p>
    </main>
  );
}
