const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v9/';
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
const piezas = [
['01-a-solas', `<div class="p" style="background:#165C47">
${LET(100, 96, `LO DIFÍCIL NO ES<br>PEDIR AYUDA.`, '#F7E7C6')}
${LET(330, 96, `LO DIFÍCIL ES<br>${marca2('CARGARLO A SOLAS.', '#F59AC8', C.tinta)}`, '#F7E7C6')}
${sombra(240, 1150, 620)}
${M(250, 610, 390, { ...P1, izq: 'abajo', der: 'papel', cara: 'llora', piernas: 'sentada' })}
${M(440, 610, 390, { izq: 'abajo', der: 'hombro', cara: 'tierna', piernas: 'sentada', tilt: -8 }, 'transform:scaleX(-1)')}
<div class="g ab" style="left:770px;top:640px;font-size:46px;color:#F7E7C6;transform:rotate(8deg)">(aquí<br>estoy)</div>
<svg class="ab" style="left:700px;top:720px" width="80" height="60"><path d="M70 6 Q30 10 12 50" fill="none" stroke="#F7E7C6" stroke-width="4" stroke-linecap="round"/><path d="M8 34 L12 52 L28 44" fill="none" stroke="#F7E7C6" stroke-width="4" stroke-linecap="round"/></svg>
${logo('#9cc5b4')}${grano}</div>`],
['02-flores', `<div class="p" style="background:#FFF6EA">${marcoFlores(C.vino, '#F59AC8', '#E2A93B')}
${LET(200, 90, `NO TIENES QUE<br>SABER DE LEYES.`, C.vino)}
${M(345, 440, 390, { izq: 'cintura', der: 'saluda', cara: 'feliz', fx: ['corazones'] })}
${LET(1000, 66, `SOLO TIENES QUE<br>${marca2('PREGUNTAR.', C.vino, '#FFF6EA')}`, C.vino)}
${logo('#b89a8c', 90)}${grano}</div>`],
['03-viernes', `<div class="p" style="background:#F59AC8">
${LET(80, 96, `PLAN PERFECTO<br>DE VIERNES:`, C.tinta)}
${sombra(150, 1120, 780)}${sofa(140, 760, 800, '#3B5BDB')}
${M(270, 560, 320, { izq: 'abajo', der: 'lupa', cara: 'sospecha', piernas: 'sentada' })}
${M(530, 570, 310, { ...P2, izq: 'abajo', der: 'cafe', cara: 'sorbe', piernas: 'sentada' })}
<div class="ab" style="left:150px;top:930px;width:780px;height:120px;background:#FFF8EC;border:4px solid ${C.tinta};border-radius:30px 30px 20px 20px;transform:rotate(-1deg);background-image:repeating-linear-gradient(45deg,transparent 0 22px,rgba(245,154,200,.5) 22px 30px)"></div>
<div class="g ab" style="left:90px;top:300px;font-size:54px;transform:rotate(-4deg)">☕ café<br>🧣 cobija<br>📄 leer el contrato<br>&nbsp;&nbsp;&nbsp;&nbsp;<u>ANTES</u> de firmar ✨</div>
<div class="g ab" style="left:700px;top:420px;font-size:44px;transform:rotate(6deg)">(sí, somos así)</div>
${logo(C.tinta)}${grano}</div>`],
['04-nube', `<div class="p" style="background:#2F5FE0">
${nube(-60, 140, 300, '#FFF8EC', false)}${nube(800, 300, 320, '#FFF8EC', false)}${nube(60, 1110, 260, '#FFF8EC', false)}
${LET(100, 104, `PREGUNTAR NO ES<br>DEBILIDAD.`, '#FFF8EC')}
${LET(350, 104, `${marca2('ES CUIDARTE.', '#FFD23F', C.tinta)}`, '#FFF8EC')}
${nube(170, 820, 740)}
${M(370, 520, 360, { izq: 'cintura', der: 'pulgar', cara: 'orgullo', fx: ['chispas'], piernas: 'sentada' })}
<div class="g ab" style="left:760px;top:600px;font-size:48px;color:#FFF8EC;transform:rotate(6deg)">(se cuidó ✨)</div>
${logo('#c9d6ff')}${grano}</div>`],
['05-voz', `<div class="p" style="background:#F2B632">
${LET(100, 100, `DONDE TE FALTE VOZ,`, C.vino)}${LET(240, 116, `${marca2('PONGO LA MÍA.', C.vino, '#FFF4D6')}`, C.vino)}
${sombra(190, 1170, 700)}
${M(200, 640, 380, { ...P1, izq: 'abajo', der: 'mano', cara: 'tierna' })}
${M(484, 640, 380, { izq: 'mano', der: 'cintura', cara: 'feliz' })}
${burbuja(560, 430, 400, 'eso es amparar ♡', 50, 'abajo-izq')}
${logo(C.vino)}${grano}</div>`],
['06-abrazo', `<div class="p" style="background:#FFF1E6">
<div class="ab" style="left:140px;top:520px;width:800px;height:800px;border-radius:50%;background:#FBC7D4"></div>
${LET(90, 80, `UN ABRAZO PARA QUIEN HOY<br>RECIBIÓ UN PAPEL<br>${marca2('QUE NO ENTIENDE.', C.vino, '#FFF1E6')}`, C.tinta)}
${sombra(250, 1170, 600)}
${M(470, 650, 390, { ...P2, izq: 'abajo', der: 'papel', cara: 'preocupa', fx: ['pregunta'] })}
${M(230, 640, 390, { izq: 'abajo', der: 'hombro', cara: 'tierna', tilt: 6 })}
<div class="g ab" style="left:70px;top:540px;font-size:44px;color:${C.vino};transform:rotate(-6deg)">🫂 mándaselo<br>a quien lo<br>necesita</div>
${logo('#b89a8c')}${grano}</div>`],
['07-ten-a-la-mano', `<div class="p" style="background:#DCEBD2">
${LET(90, 74, `PARA TU PRIMERA CONSULTA,<br>${marca2('TEN A LA MANO:', '#165C47', '#FFF8EC')}`, '#165C47')}
<div class="ab" style="left:70px;top:330px;width:700px;display:grid;grid-template-columns:1fr 1fr;gap:28px">
${[['papeles', 'los papeles<br>que te dieron'], ['capturas', 'mensajes y<br>capturas'], ['fechas', 'fechas<br>importantes'], ['preguntas', 'tus preguntas<br>anotadas']].map(([o, t], i) => `<div style="background:#FFF8EC;border:4px solid ${C.tinta};border-radius:26px;box-shadow:6px 6px 0 #165C47;padding:12px 10px 16px;text-align:center;transform:rotate(${[-2, 1.5, 1, -1.5][i]}deg)"><svg width="200" height="180" viewBox="0 0 200 190"><g filter="url(#lapiz)">${objeto(o)}</g></svg><div class="g" style="font-size:38px;line-height:1">${t}</div></div>`).join('')}</div>
${M(760, 640, 290, { izq: 'cintura', der: 'senala', cara: 'guino' }, 'transform:scaleX(-1)')}
<div class="g ab" style="left:770px;top:1080px;font-size:38px;color:#165C47;transform:rotate(-4deg)">y lo demás<br>lo revisamos<br>contigo ✨</div>
${logo('#5c7f6a')}${grano}</div>`],
['08-diciembre', `<div class="p" style="background:${C.vino}">${papelPicado(['#F59AC8', '#F2B632', '#5BA88C', '#6E8CF0', '#FFF8EC'])}
${LET(260, 98, `QUE 2027 EMPIECE<br>CON TODO CLARO`, '#FFF4D6')}${LET(480, 70, `(Y ${marca2('POR ESCRITO', '#F2B632', C.vino)} ✍️)`, '#FFF4D6')}
${sombra(230, 1170, 640)}
${M(240, 650, 370, { izq: 'cintura', der: 'cafe', cara: 'sorbe', saco: '#C0392B', sueter: true })}
${M(500, 650, 370, { ...P1, saco: '#2E7D5B', izq: 'cafe', der: 'abajo', cara: 'feliz' })}
<div class="g ab" style="left:770px;top:640px;font-size:44px;color:#FFF4D6;transform:rotate(8deg)">felices<br>fiestas ✨</div>
${logo('#e6c9c4')}${grano}</div>`],
['09-vas-bien', `<div class="p" style="background:#FFE3CF">
<div class="ab" style="left:680px;top:620px;width:340px;height:340px;border-radius:50%;background:#FFB46B"></div>
${LET(80, 120, `VA A PASAR.`, C.vino)}
${LET(240, 70, `Y VAS A SABER QUE HICISTE<br>LO CORRECTO:<br>${marca2('PREGUNTAR A TIEMPO.', C.vino, '#FFE3CF')}`, C.tinta)}
${sombra(200, 1170, 680)}
${M(440, 610, 400, { ...P2, izq: 'arriba', der: 'arriba', cara: 'feliz', salto: true, fx: ['chispas'] }, 'transform:translateY(-30px)')}
${M(160, 660, 360, { izq: 'aplaude', der: 'aplaude', cara: 'risa' })}
<div class="g ab" style="left:70px;top:600px;font-size:46px;color:${C.vino};transform:rotate(-8deg)">👏 ¡bien!</div>
${logo('#b89a8c')}${grano}</div>`],
];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const solo = process.argv[2];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (const [n, h] of piezas) {
    if (solo && !n.startsWith(solo)) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${h}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.locator('.p').first().screenshot({ path: out + n + '.png' });
  }
  await b.close();
})();
