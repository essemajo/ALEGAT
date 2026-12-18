const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v12/';
const marca = (l, o) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M58.2 14 L60.6 14 L31.61 97.5 Q30.9 101.5 35.5 101.5 L39.5 101.5 L39.5 103.5 L19.5 103.5 L19.5 101.5 L24 101.5 Q28.6 101.5 29.21 97.5 Z" fill="${l}"/><path d="M58.2 14 L63 14 L90.35 97.5 Q91.2 101.5 96 101.5 L101 101.5 L101 103.5 L74 103.5 L74 101.5 L76.5 101.5 Q80 101.5 80.56 97.5 Z" fill="${l}"/><g fill="${o}"><path d="M60.6 4.4 L62.8 7.6 L60.6 10.8 L58.4 7.6 Z"/><rect x="12" y="59.3" width="96" height="1.8"/><path d="M7 81.9 Q8 88.8 17 89.1 Q26 88.8 27 81.9 Z M93 81.9 Q94 88.8 103 89.1 Q112 88.8 113 81.9 Z"/></g><g stroke="${o}" fill="none" stroke-width=".8"><path d="M17 61 L7.4 81 M17 61 L26.6 81 M103 61 L93.4 81 M103 61 L112.6 81 M5.6 81 H28.4 M91.6 81 H114.4"/></g></svg>`;
const logo = (c = '#8f867a', b = 46) => `<div style="position:absolute;left:0;right:0;bottom:${b}px;display:flex;justify-content:center;align-items:center;gap:10px;color:${c};opacity:.9;z-index:5"><div style="width:44px;height:44px">${marca(c, c)}</div><span style="font-family:Cinzel;font-weight:600;letter-spacing:.16em;font-size:24px">AMPARA</span></div>`;
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Patrick+Hand+SC&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:1080px;height:1350px;position:relative;overflow:hidden}.ab{position:absolute}
.let{font-family:'Patrick Hand SC';letter-spacing:.02em;line-height:1.02;text-align:center}.g{font-family:Gaegu;font-weight:700}
</style>`;
const grano = `<svg class="ab" style="inset:0;z-index:4;pointer-events:none" width="1080" height="1350"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const M = (x, y, w, o, extra = '') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;${extra}">${lic(o)}</div>`;
const LET = (y, size, html, color, extra = '') => `<div class="let ab" style="left:80px;right:80px;top:${y}px;font-size:${size}px;color:${color};${extra}">${html}</div>`;
const marca2 = (t, bg, c) => `<span style="background:${bg};color:${c};padding:0 14px;border-radius:12px;display:inline-block;transform:rotate(-1.5deg)">${t}</span>`;
const burbuja = (x, y, w, txt, size = 40, cola = 'abajo-izq', bg = '#FFF8EC') => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;background:${bg};border:4px solid ${C.tinta};border-radius:44px;padding:18px 26px;font-size:${size}px;line-height:1.05;text-align:center;color:${C.tinta}">${txt}<svg style="position:absolute;${cola === 'abajo-izq' ? 'left:60px' : 'right:60px'};bottom:-38px" width="50" height="42"><path d="M4 0 L${cola === 'abajo-izq' ? '10 38 L38' : '42 38 L14'} 0" fill="${bg}" stroke="${C.tinta}" stroke-width="4" stroke-linejoin="round"/><rect x="0" y="-6" width="50" height="9" fill="${bg}"/></svg></div>`;
const nube = (x, y, w, c = '#FFF8EC', borde = true) => `<svg class="ab" style="left:${x}px;top:${y}px" width="${w}" height="${w * 0.42}" viewBox="0 0 200 84" overflow="visible"><g filter="url(#lapiz)"><path d="M20 76 Q0 76 4 60 Q8 44 30 48 Q30 22 58 24 Q72 4 98 12 Q118 0 134 18 Q160 12 166 36 Q196 36 194 58 Q194 78 172 76 Z" fill="${c}" ${borde ? L : ''}/></g></svg>`;
const sombra = (x, y, w) => `<div class="ab" style="left:${x}px;top:${y - 45}px;width:${w}px;height:${w * 0.12}px;border-radius:50%;background:rgba(0,0,0,.16)"></div>`;
const flor = (x, y, s, c1, c2, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-15" rx="9" ry="15" fill="${c1}" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="${c2}"/></g>`;
const hoja = (x, y, s, c, r) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 Q14 -20 0 -44 Q-14 -20 0 0 Z M0 0 V-40" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const marcoFlores = (c1, c2, c3) => { let g = ''; const pts = []; for (let i = 0; i <= 10; i++) { pts.push([60 + i * 96, 60], [60 + i * 96, 1290]); } for (let j = 1; j < 13; j++) { pts.push([60, 60 + j * 98], [1020, 60 + j * 98]); }
  pts.forEach(([x, y], i) => { g += i % 3 === 0 ? flor(x, y, 1.5, c1, c2, i * 17) : i % 3 === 1 ? hoja(x, y, 1.1, c3, i * 47) + hoja(x, y, 0.9, c3, i * 47 + 120) : flor(x, y, 0.9, c2, c1, i * 31); });
  return `<svg class="ab" style="inset:0" width="1080" height="1350"><g filter="url(#lapiz)">${g}</g></svg>`; };
const papelPicado = (cols) => `<svg class="ab" style="left:0;top:0" width="1080" height="260"><path d="M0 30 Q540 70 1080 30" fill="none" stroke="${C.crema}" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const x = 20 + i * 118, y = 34 + Math.sin(i / 8 * Math.PI) * 18; const c = cols[i % cols.length];
  return `<g transform="translate(${x} ${y}) rotate(${(i % 2 ? 3 : -3)})"><path d="M0 0 H100 V120 L88 132 L76 120 L64 132 L50 120 L36 132 L24 120 L12 132 L0 120 Z" fill="${c}"/><circle cx="50" cy="52" r="16" fill="${C.vino}"/><path d="M20 30 h10 v10 h-10z M70 30 h10 v10 h-10z M20 84 l10 -10 l10 10 z M60 84 l10 -10 l10 10 z M42 96 h16 v8 h-16z" fill="${C.vino}"/></g>`; }).join('')}</svg>`;
const sofa = (x, y, w, c) => `<svg class="ab" style="left:${x}px;top:${y}px" width="${w}" height="${w * 0.5}" viewBox="0 0 400 200" overflow="visible"><g filter="url(#lapiz)" ${L} stroke-width="5"><rect x="20" y="10" width="360" height="120" rx="40" fill="${c}"/><rect x="0" y="90" width="80" height="100" rx="30" fill="${c}"/><rect x="320" y="90" width="80" height="100" rx="30" fill="${c}"/><rect x="60" y="110" width="280" height="70" rx="20" fill="${c}"/><path d="M60 196 v14 M340 196 v14" stroke-width="10"/></g></svg>`;
const P1 = { peinado: 'bob', piel: '#C58A63', pelo: '#2B2B2B', saco: '#5BA88C', sueter: true };
const P2 = { peinado: 'chongo', piel: '#F0C8A8', pelo: '#8A5A2B', saco: '#F2A541', sueter: true };
const objeto = (tipo) => ({
  papeles: `<rect x="30" y="20" width="110" height="140" rx="6" fill="#fff" ${L} stroke-width="5" transform="rotate(-8 85 90)"/><rect x="50" y="30" width="110" height="140" rx="6" fill="#fff" ${L} stroke-width="5"/><path d="M68 60 h74 M68 82 h74 M68 104 h56 M68 126 h74" stroke="#bbb" stroke-width="6" stroke-linecap="round"/>`,
  capturas: `<rect x="50" y="10" width="100" height="170" rx="18" fill="${C.tinta}"/><rect x="60" y="26" width="80" height="136" rx="6" fill="#EAF1F8"/><rect x="66" y="40" width="54" height="22" rx="8" fill="#fff"/><rect x="80" y="72" width="54" height="22" rx="8" fill="#DCF8C6"/><rect x="66" y="104" width="60" height="22" rx="8" fill="#fff"/>`,
  fechas: `<rect x="30" y="30" width="140" height="130" rx="12" fill="#fff" ${L} stroke-width="5"/><rect x="30" y="30" width="140" height="36" rx="12" fill="${C.rojo}" ${L} stroke-width="5"/><path d="M62 18 v26 M138 18 v26" ${L} stroke-width="8"/><text x="100" y="138" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="64" fill="${C.tinta}">18</text>`,
  preguntas: `<rect x="40" y="16" width="120" height="160" rx="8" fill="${C.mostaza}" ${L} stroke-width="5"/><rect x="56" y="30" width="96" height="134" fill="#FFF8EC"/><path d="M68 56 h70 M68 84 h70 M68 112 h50" stroke="#c9b9a0" stroke-width="5" stroke-linecap="round"/><text x="132" y="150" font-family="Gaegu" font-weight="700" font-size="56" fill="${C.vino}">?</text>`,
})[tipo];
const TIA = { peinado: 'chongo', piel: '#E2A884', pelo: '#BDBDBD', saco: '#8E6BBF', sueter: true };
const P3 = { peinado: 'bob', piel: '#8D5A3B', pelo: '#1E1E1E', saco: '#E86F51', sueter: true };
const DOO = {
  estrella: ['M30 6 L36 24 L54 24 L40 35 L45 53 L30 42 L15 53 L20 35 L6 24 L24 24 Z', 1],
  corazon: ['M30 52 C6 36 8 14 22 14 C28 14 30 20 30 22 C30 20 32 14 38 14 C52 14 54 36 30 52 Z', 1],
  chispa: ['M30 4 L34 26 L56 30 L34 34 L30 56 L26 34 L4 30 L26 26 Z', 1],
  espiral: ['M30 30 a4 4 0 1 1 8 0 a8 8 0 1 1 -16 0 a12 12 0 1 1 24 0 a16 16 0 1 1 -32 0', 0],
  flecha: ['M8 46 Q24 10 50 16 M40 8 L50 16 L42 26', 0],
  garabato: ['M4 34 q7 -16 14 0 t14 0 t14 0 t14 0', 0],
  rayos: ['M30 4 v12 M30 44 v12 M4 30 h12 M44 30 h12 M12 12 l8 8 M40 40 l8 8 M48 12 l-8 8 M20 40 l-8 8', 0],
  nube: ['M14 44 Q2 44 4 34 Q6 24 18 26 Q20 12 34 14 Q48 10 50 26 Q60 28 56 40 Q54 46 44 44 Z', 1],
  flor: ['M30 30 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M30 12 a8 8 0 1 1 0.1 0 M48 30 a8 8 0 1 1 0.1 0 M30 48 a8 8 0 1 1 0.1 0 M12 30 a8 8 0 1 1 0.1 0', 1],
  ojo: ['M6 30 Q30 8 54 30 Q30 52 6 30 Z M30 24 a6 6 0 1 1 -0.1 0', 0],
  exclama: ['M24 6 h12 l-3 30 h-6 z M30 44 a5 5 0 1 1 -0.1 0', 1],
  pregunta: ['M18 20 Q18 6 30 6 Q44 6 44 20 Q44 30 32 34 V40 M32 50 a3 3 0 1 1 -0.1 0', 0],
};
const doo = (t, x, y, s = 1, c = C.tinta, r = 0, fill) => { const [d, f] = DOO[t]; return `<svg class="ab" style="left:${x}px;top:${y}px;transform:rotate(${r}deg)" width="${60 * s}" height="${60 * s}" viewBox="0 0 60 60" overflow="visible"><g filter="url(#lapiz)"><path d="${d}" fill="${f ? (fill || c) : 'none'}" stroke="${f && !fill ? 'none' : (f ? C.tinta : c)}" stroke-width="${f ? 2.5 : 4}" stroke-linecap="round" stroke-linejoin="round"/></g></svg>`; };
const lluvia = (n, c) => Array.from({ length: n }, (_, i) => `<div class="ab" style="left:${(i * 137) % 1060}px;top:${440 + (i * 263) % 860}px;width:5px;height:${30 + (i % 3) * 14}px;background:${c};border-radius:4px;transform:rotate(14deg);opacity:.7"></div>`).join('');
const paraguas = (x, y, w, c) => `<svg class="ab" style="left:${x}px;top:${y}px" width="${w}" height="${w * 0.9}" viewBox="0 0 200 180" overflow="visible"><g filter="url(#lapiz)" ${L} stroke-width="4"><path d="M6 80 Q100 -40 194 80 Q170 66 148 80 Q124 66 100 80 Q76 66 52 80 Q30 66 6 80 Z" fill="${c}"/><path d="M100 80 V170 Q100 182 88 178" fill="none" stroke-width="6"/><path d="M100 14 V2" stroke-width="6"/><path d="M52 80 Q70 20 100 14 Q130 20 148 80" fill="none" stroke-width="2.5" opacity=".6"/></g></svg>`;
const piel = { abajo: 0 };
module.exports = { M, LET, marca2, burbuja, nube, sombra, flor, hoja, marcoFlores, papelPicado, sofa, P1, P2, P3, TIA, doo, lluvia, paraguas, logo, defs, css, grano, lic, C, L };
