// Íconos de línea. Sin dependencias de servidor: los usan también componentes de cliente.
export function Icon({ d, size = 22 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {d.split('|').map((p, i) => <path key={i} d={p} />)}
    </svg>
  );
}
export const I = {
  back: 'M15 18l-6-6 6-6',
  scale: 'M12 3v18|M5 21h14|M4 7h16|M7 7l-3 7a3 3 0 0 0 6 0z|M17 7l-3 7a3 3 0 0 0 6 0z',
  home: 'M3 11l9-8 9 8|M5 10v10h14V10',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M4 21a8 8 0 0 1 16 0',
  doc: 'M14 3H6v18h12V7z|M14 3v4h4|M9 13h6|M9 17h6',
  chat: 'M4 5h16v11H8l-4 4z',
  cal: 'M4 6h16v15H4z|M4 10h16|M8 3v4|M16 3v4',
  lock: 'M6 11h12v10H6z|M8 11V8a4 4 0 0 1 8 0v3',
  x: 'M6 6l12 12|M18 6L6 18',
  video: 'M3 7h12v10H3z|M15 10l6-3v10l-6-3',
  wa: 'M4 20l1.3-4A8 8 0 1 1 8.5 19.2L4 20zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .9a5 5 0 0 1-2.8-2.8l.9-1-1-2L9 8.5',
  phone: 'M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2',
  check: 'M5 12l5 5L20 7',
  plus: 'M12 5v14|M5 12h14',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  mask: 'M3 9c3-2 15-2 18 0 0 6-4 9-9 9S3 15 3 9z|M8 11h1|M15 11h1',
  family: 'M8 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z|M16 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z|M3 20c.5-3.5 2.5-5.5 5-5.5s4.5 2 5 5.5|M11 20c.5-3.5 2.5-5.5 5-5.5s4.5 2 5 5.5',
  work: 'M3 7h18v13H3z|M9 7V5h6v2|M3 12h18',
  key: 'M8 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z|M12 12h9|M18 12v3|M21 12v2',
  scroll: 'M6 4h12v16H6z|M9 9h6|M9 13h6|M9 17h3',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z|M10 20a2 2 0 0 0 4 0',
  star: 'M12 3l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 17l-5.4 2.8 1.1-6.1L3.2 9.4l6.1-.8z',
  help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14|M12 17.5v.5',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z|M12 7v5l3 2',
};
