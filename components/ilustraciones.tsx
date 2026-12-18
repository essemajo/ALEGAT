// Ilustraciones de línea fina, en el mismo trazo que el logo. Un arco que “ampara”.
// Sin fotos de stock: los rostros genéricos restan confianza en temas legales.

export function Amparo({ size = 180, color = '#D8B868', fondo = false }: { size?: number; color?: string; fondo?: boolean }) {
  return (
    <svg width={size} height={size * 0.9} viewBox="0 0 220 200" fill="none" stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {fondo && <g opacity=".3"><circle cx="110" cy="100" r="88" /><circle cx="110" cy="100" r="78" /><circle cx="110" cy="100" r="68" /></g>}
      <path d="M40 150 Q110 10 180 150" /><path d="M52 150 Q110 30 168 150" opacity=".55" />
      <rect x="86" y="64" width="48" height="84" rx="8" /><rect x="92" y="74" width="36" height="60" rx="3" opacity=".6" />
      <path d="M110 82v38M98 94h24M98 94l-5 12a5 5 0 0 0 10 0zM122 94l-5 12a5 5 0 0 0 10 0zM102 122h16" />
      <path d="M60 150c6-14 18-18 30-10l8 6M160 150c-6-14-18-18-30-10l-8 6" />
      <path d="M30 150h160" />
      <path d="M110 40l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" fill={color} stroke="none" />
    </svg>
  );
}

export function CarpetaVacia({ size = 120 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 150 120" aria-hidden>
      <path d="M14 30a8 8 0 0 1 8-8h30l10 10h66a8 8 0 0 1 8 8v62a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#F4E7EA" />
      <rect x="42" y="14" width="56" height="70" rx="5" fill="#fff" stroke="#5A1A2A" strokeWidth="2" />
      <path d="M52 32h36M52 42h36M52 52h22" stroke="#5A1A2A" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M14 52h122v50a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8z" fill="#5A1A2A" />
      <circle cx="112" cy="40" r="15" fill="#3E5C48" /><path d="M105 40l5 5 9-10" stroke="#fff" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 82h26" stroke="#D8B868" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Estampa({ arriba = 'Pagado', abajo = 'Ampara' }: { arriba?: string; abajo?: string }) {
  return <span className="estampa" role="img" aria-label={`Sello: ${arriba}`}><span>{abajo}</span><b>{arriba}</b><span>✓</span></span>;
}
