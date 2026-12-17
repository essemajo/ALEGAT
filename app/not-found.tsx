import Link from 'next/link';
export default function NotFound() {
  return (
    <main className="app" style={{ justifyContent: 'center', padding: 24, gap: 16, textAlign: 'center' }}>
      <h1 className="serif" style={{ fontSize: 30, margin: 0 }}>No encontramos esta página</h1>
      <Link href="/" className="btn">Ir al inicio</Link>
    </main>
  );
}
