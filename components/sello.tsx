// Sello circular, como el de un despacho: nombre profesional y cédula alrededor, iniciales al centro.
export function SelloCircular({ nombre, cedula, size = 112, color = '#6B1E2E' }: { nombre: string; cedula: string; size?: number; color?: string }) {
  const iniciales = nombre.replace(/^(Lic\.|Licda\.|Mtra\.|Dra\.)\s*/i, '').split(/\s+/).filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w)).slice(0, 2).map((w) => w[0]).join('');
  const texto = `LICENCIADA EN DERECHO · CÉDULA ${cedula} · AMPARA ·`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" role="img" aria-label={`Sello de ${nombre}, cédula ${cedula}`} style={{ transform: 'rotate(-6deg)', flexShrink: 0 }}>
      <defs><path id="sello-arco" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" /></defs>
      <circle cx="60" cy="60" r="57" fill="none" stroke={color} strokeWidth="2" />
      <circle cx="60" cy="60" r="53" fill="none" stroke={color} strokeWidth=".8" />
      <circle cx="60" cy="60" r="34" fill="none" stroke={color} strokeWidth=".8" />
      <text fill={color} style={{ fontFamily: 'var(--mono)', fontSize: 8.6, letterSpacing: 1.2 }}><textPath href="#sello-arco" textLength="272">{texto}</textPath></text>
      <text x="60" y="68" textAnchor="middle" fill={color} style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 26, fontWeight: 600 }}>{iniciales || '§'}</text>
    </svg>
  );
}
