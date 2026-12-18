// Marca de Ampara: «A» romana con balanza (trazo fino). `fondo` es el color de lo que hay detrás,
// para la línea grabada de la pierna gruesa.
type P = { size?: number; letra?: string; oro?: string; fondo?: string; lamina?: boolean };

export function Marca({ size = 48, letra = '#5A1A2A', oro = '#A8832F', fondo = '#F6F3EC', lamina = false }: P) {
  // Con `lamina`, el oro lleva el brillo de una hoja de oro en vez de un tono plano.
  const id = `lamina-${size}`;
  if (lamina) oro = `url(#${id})`;
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      {lamina && <defs><linearGradient id={id} x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse"><stop offset="0" stopColor="#8C6A24" /><stop offset=".3" stopColor="#C29A45" /><stop offset=".48" stopColor="#EBD597" /><stop offset=".62" stopColor="#C09743" /><stop offset="1" stopColor="#8C6A24" /></linearGradient></defs>}
      <rect x="57.4" y="13.2" width="6.8" height="0.9" rx="0.3" fill={letra} />
      <path d="M58.2 14 L60.6 14 L31.61 97.5 Q30.9 101.5 35.5 101.5 L39.5 101.5 L39.5 103.5 L19.5 103.5 L19.5 101.5 L24 101.5 Q28.6 101.5 29.21 97.5 Z" fill={letra} />
      <path d="M58.2 14 L63 14 L90.35 97.5 Q91.2 101.5 96 101.5 L101 101.5 L101 103.5 L74 103.5 L74 101.5 L76.5 101.5 Q80 101.5 80.56 97.5 Z" fill={letra} />
      <path d="M63 23 L84.6 94" stroke={fondo} strokeWidth="0.7" strokeLinecap="round" />
      <path d="M60.6 4.4 L62.8 7.6 L60.6 10.8 L58.4 7.6 Z" fill={oro} />
      <circle cx="60.6" cy="2.6" r="0.9" fill={oro} />
      <path d="M60.6 10.8 V13.2" stroke={oro} strokeWidth="0.5" />
      <rect x="12" y="59.3" width="96" height="1.5" rx="0.75" fill={oro} />
      <circle cx="11.6" cy="60.05" r="1.5" fill={oro} />
      <circle cx="108.4" cy="60.05" r="1.5" fill={oro} />
      <path d="M60 57.4 L62.6 60.05 L60 62.7 L57.4 60.05 Z" fill={oro} />
      <circle cx="17" cy="62.6" r="1.3" fill="none" stroke={oro} strokeWidth="0.6" />
      <circle cx="103" cy="62.6" r="1.3" fill="none" stroke={oro} strokeWidth="0.6" />
      <path d="M17 60.8 V61.3 M103 60.8 V61.3" stroke={oro} strokeWidth="0.6" />
      <path d="M17 63.9 L7.4 81 M17 63.9 L17 81 M17 63.9 L26.6 81 M103 63.9 L93.4 81 M103 63.9 L103 81 M103 63.9 L112.6 81" stroke={oro} strokeWidth="0.5" fill="none" />
      <path d="M5.6 81 H28.4 M91.6 81 H114.4" stroke={oro} strokeWidth="0.9" strokeLinecap="round" />
      <path d="M7 81.9 Q8 88.8 17 89.1 Q26 88.8 27 81.9 Z M93 81.9 Q94 88.8 103 89.1 Q112 88.8 113 81.9 Z" fill={oro} />
    </svg>
  );
}

// Nombre en letra romana.
export function Nombre({ size = 26, color = 'currentColor' }: { size?: number; color?: string }) {
  return <span style={{ fontFamily: "'Cinzel', Georgia, serif", fontWeight: 600, letterSpacing: '0.16em', fontSize: size, color, lineHeight: 1 }}>AMPARA</span>;
}
