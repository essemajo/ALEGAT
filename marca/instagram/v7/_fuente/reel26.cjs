// v26 — Reels virales y dinámicos de la monita (9:16): cortes rápidos, textos que rebotan, sellos, chats y cierre de $199.
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const { lic } = require('./monita3.cjs');
const { logo } = require('./comun12.cjs');
const { P: FAM } = require('./familia.cjs');
const OUT = '/home/user/alegato/marca/instagram/v26/';
const W = 1080, H = 1920, T = '#2A2420', VINO = '#6B1E2E', AM = '#FFE14D';
const LILA = '#C9A2FF', AZUL = '#7FB4FF', CORAL = '#FF8A65', VERDE = '#7CDBA8', ROSA = '#FF8FB8', AMAR = '#FFD23F', CREMA = '#F6EEE3';
const PJ = {
  papa: { peinado: 'corto', pelo: '#2A1F1A', piel: '#C9906A', ropa: 'camisa', saco: '#4F7FC9', barba: '#3A2C24', rubor: .3 },
  hijo: { peinado: 'corto', pelo: '#1E1A18', piel: '#D19A74', sueter: true, saco: '#5E6B7A', rubor: .3 },
  vecino: { peinado: 'corto', pelo: '#3A2A20', piel: '#D9A07E', ropa: 'camisa', saco: '#C0504D', rubor: .3 },
};
const spec = (k) => k === 'monita' ? {} : PJ[k] ?? FAM[k].o;

const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:wght@700;800&family=Instrument+Serif:ital@1&family=Gaegu:wght@700&family=Inter:wght@500;700;800&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden;background:#000}.ab{position:absolute}
.br{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.015em;line-height:1.04}.is{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400}.g{font-family:Gaegu;font-weight:700;line-height:1.08}
.cap{background:#fff;border:6px solid ${T};border-radius:30px;box-shadow:12px 12px 0 ${T};padding:22px 30px;color:${T}}
.hl{background:${AM};padding:0 10px;border-radius:10px;box-decoration-break:clone;-webkit-box-decoration-break:clone}
</style>`;

// ---------- piezas ----------
const A = (s, e, a, style, html, r = 0) => `<div class="ab" data-s="${s}" data-e="${e}" data-a="${a}" data-r="${r}" style="${style}">${html}</div>`;
// fondo de escena con puntitos que se mueven
const esc = (s, e, bg, punch = true) => A(s, e, (punch ? 'punch+' : '') + 'dots', `inset:0;background-color:${bg};background-image:radial-gradient(rgba(255,255,255,.32) 5px,transparent 6px);background-size:72px 72px;z-index:0`, '');
const cap = (s, e, a, x, y, w, html, fs = 64, r = 0, extra = '') => A(s, e, a, `left:${x}px;top:${y}px;width:${w}px;z-index:6;${extra}`, `<div class="cap br" style="font-size:${fs}px">${html}</div>`, r);
const sub = (s, e, a, x, y, w, html, fs = 46, bg = AM, r = 0) => A(s, e, a, `left:${x}px;top:${y}px;width:${w}px;z-index:7`, `<div class="g" style="font-size:${fs}px;background:${bg};border:5px solid ${T};border-radius:26px;padding:12px 24px;color:${T};box-shadow:8px 8px 0 ${T}">${html}</div>`, r);
const ch = (s, e, a, k, x, y, w, o = {}, r = 0, z = 4) => A(s, e, a, `left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform-origin:50% 100%`, lic({ ...spec(k), ...o }), r);
const emo = (s, e, a, x, y, fs, t, r = 0, z = 8) => A(s, e, a, `left:${x}px;top:${y}px;font-size:${fs}px;line-height:1;z-index:${z}`, t, r);
const sello = (s, e, x, y, txt, c = '#E0262E', fs = 110, r = -12) => A(s, e, 'stamp', `left:${x}px;top:${y}px;z-index:12`, `<div class="br" style="font-size:${fs}px;color:${c};border:12px solid ${c};border-radius:24px;padding:4px 30px;background:rgba(255,255,255,.88);white-space:nowrap">${txt}</div>`, r);
const num = (s, e, x, y, n, bg = VINO) => A(s, e, 'stamp', `left:${x}px;top:${y}px;z-index:9`, `<div class="br" style="width:190px;height:190px;border-radius:50%;background:${bg};color:#fff;border:7px solid ${T};box-shadow:10px 10px 0 ${T};font-size:130px;display:flex;align-items:center;justify-content:center">${n}</div>`, -6);
const flash = (s) => A(s, s + .3, 'flash', 'inset:0;background:#fff;z-index:30', '');
const marca = (c = T) => `<div class="ab" style="left:0;right:0;top:120px;text-align:center;z-index:25;font:600 28px Cinzel;letter-spacing:.2em;color:${c};opacity:.75">AMPARA</div>`;
const confeti = (s, e, n = 36) => Array.from({ length: n }, (_, i) => { const x = (i * 149) % 1040, y0 = -200 - (i * 97) % 900, c = [AM, ROSA, AZUL, VERDE, CORAL, '#fff'][i % 6];
  return A(s, e, `fall`, `left:${x}px;top:${y0}px;width:${18 + i % 3 * 6}px;height:${12 + i % 2 * 8}px;background:${c};border:3px solid ${T};border-radius:4px;z-index:3`, '', i * 37); }).join('');
const burbuja = (s, e, yo, y, html, hora = '') => A(s, e, yo ? 'slideR' : 'slideL', `${yo ? 'right' : 'left'}:120px;top:${y}px;max-width:640px;z-index:7`,
  `<div style="background:${yo ? '#D9FDD3' : '#fff'};border:5px solid ${T};border-radius:${yo ? '30px 30px 8px 30px' : '30px 30px 30px 8px'};padding:16px 26px;font:600 40px/1.25 Inter;color:${T};box-shadow:8px 8px 0 ${T}">${html}<div style="font-size:24px;color:#8A817B;text-align:right">${hora}</div></div>`);
const tel = (s, e, titulo, color = '#3D8B6E') => A(s, e, 'slideU', `left:90px;top:330px;width:900px;height:1180px;z-index:5`,
  `<div style="width:100%;height:100%;background:#EFE7DC;border:7px solid ${T};border-radius:50px;box-shadow:14px 14px 0 ${T};overflow:hidden"><div style="height:110px;background:${color};color:#fff;font:800 40px Inter;display:flex;align-items:center;padding:0 36px;gap:16px">${titulo}</div></div>`);

// cierre de $199 (igual para todos)
const cierre = (s, e, bg = AMAR, gancho = 'Tu primera consulta') => [
  esc(s, e, bg), flash(s),
  cap(s, e, 'pop', 90, 300, 900, `${gancho}`, 66, -2, 'text-align:center'),
  A(s + .25, e, 'stamp+pulse', `left:160px;top:500px;width:760px;z-index:9;text-align:center`, `<div class="br" style="font-size:230px;color:${T};background:#fff;border:9px solid ${T};border-radius:40px;box-shadow:16px 16px 0 ${T}">$199<span style="font-size:60px"> MXN</span></div>`, -4),
  sub(s + .55, e, 'slideL', 90, 860, 620, '✔ te escuchamos sin juzgarte<br>✔ videollamada, llamada<br>&nbsp;&nbsp;&nbsp;o WhatsApp 📱<br>✔ Penal · Civil · Familiar', 44, '#fff', -2),
  ch(s + .4, e, 'pop+hop', 'monita', 700, 830, 300, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['chispas'] }),
  A(s + .8, e, 'slideU+pulse', `left:90px;top:1300px;width:900px;z-index:10;text-align:center`, `<div class="br" style="font-size:58px;background:${VINO};color:#fff;border:6px solid ${T};border-radius:60px;padding:22px 20px;box-shadow:10px 10px 0 ${T}">Escríbenos “199” 💬</div><div class="g" style="font-size:38px;color:${T};margin-top:16px">o agenda desde el link de la bio · Sonora, BC y BCS</div>`),
  A(s, e, '', 'left:0;right:0;bottom:0;height:400px;z-index:11', logo(T, 300)),
].join('');

// ---------- REELS ----------
const REELS = {
'reel8-mito-o-verdad': { dur: 12, tema: 'Familiar', html: [
  esc(0, 2.2, LILA), cap(0, 2.2, 'pop+wobble', 90, 330, 900, '¿<span class="hl">MITO</span> o <span class="hl">VERDAD</span>? 🤔', 110, -3, 'text-align:center'),
  sub(.35, 2.2, 'slideU', 220, 620, 640, 'edición pensión y familia 👨‍👩‍👧', 46, '#fff', 2),
  ch(.15, 2.2, 'pop+hop', 'monita', 330, 820, 420, { cara: 'piensa', izq: 'cintura', der: 'barbilla', fx: ['pregunta'] }),
  esc(2.2, 4.6, AZUL), cap(2.2, 4.6, 'slideL', 70, 300, 940, '“Si no me da pensión, <span class="hl">no le dejo ver</span> a los niños”', 70, -2),
  ch(2.3, 4.6, 'pop+bob', 'monita', 600, 820, 400, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }), sello(3.1, 4.6, 110, 900, 'MITO ❌'),
  sub(3.5, 4.6, 'slideU', 70, 1230, 760, 'La pensión y la convivencia <b>son cosas distintas</b>.', 46),
  esc(4.6, 7.0, CORAL), cap(4.6, 7.0, 'slideR', 70, 300, 940, '“La pensión <span class="hl">se acaba a los 18</span>, sí o sí”', 72, 2),
  ch(4.7, 7.0, 'pop+bob', 'monita', 600, 820, 400, { cara: 'ceja', izq: 'cintura', der: 'senala' }), sello(5.5, 7.0, 110, 900, 'MITO ❌'),
  sub(5.9, 7.0, 'slideU', 70, 1230, 780, 'Puede seguir si estudia (según tu estado).', 46),
  esc(7.0, 9.6, VERDE), cap(7.0, 9.6, 'slideL', 70, 300, 940, '“Los hijos fuera del matrimonio <span class="hl">tienen los mismos derechos</span>”', 66, -2),
  ch(7.1, 9.6, 'pop+hop', 'monita', 600, 820, 400, { cara: 'feliz', izq: 'cintura', der: 'pulgar', fx: ['chispas'] }), sello(7.9, 9.6, 90, 900, 'VERDAD ✅', '#1E8A4C'),
  sub(8.3, 9.6, 'slideU', 70, 1230, 760, 'Pensión, apellido y herencia: igual.', 46),
  cierre(9.6, 12, AMAR, 'Tu caso no es un mito 💛'),
].join('') },

'reel9-si-te-detienen': { dur: 12.4, tema: 'Penal', html: [
  esc(0, 2.3, CORAL), flash(0), cap(0, 2.3, 'pop+shake', 80, 300, 920, '3 errores que <span class="hl">NO</span> debes cometer si te detienen', 82, -2),
  emo(.2, 2.3, 'pop+wobble', 800, 660, 170, '🚨'), ch(.25, 2.3, 'pop+shake', 'monita', 300, 760, 450, { cara: 'grito', izq: 'cintura', der: 'alto', fx: ['sudor'] }),
  esc(2.3, 4.5, AZUL), num(2.3, 4.5, 90, 300, '1'), cap(2.45, 4.5, 'slideR', 320, 320, 680, 'Declarar sin abogada', 70, 2),
  ch(2.5, 4.5, 'pop+bob', 'monita', 330, 760, 420, { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] }), sello(3.2, 4.5, 770, 830, '❌', '#E0262E', 130, 8),
  sub(3.5, 4.5, 'slideU', 80, 1280, 900, 'Tienes derecho a <b>guardar silencio</b> y a tu defensa.', 46),
  esc(4.5, 6.7, AMAR), num(4.5, 6.7, 90, 300, '2'), cap(4.65, 6.7, 'slideR', 320, 320, 680, 'Firmar algo que no leíste', 70, -2),
  ch(4.7, 6.7, 'pop+bob', 'monita', 330, 760, 420, { cara: 'shock', izq: 'cintura', der: 'papel', fx: ['sudor'] }), sello(5.4, 6.7, 770, 830, '❌', '#E0262E', 130, 8),
  sub(5.7, 6.7, 'slideU', 80, 1280, 900, 'Sin tu abogada, <b>no firmes nada</b>.', 46),
  esc(6.7, 8.9, VERDE), num(6.7, 8.9, 90, 300, '3'), cap(6.85, 8.9, 'slideR', 320, 320, 680, 'No pedir que avisen a tu familia', 66, 2),
  ch(6.9, 8.9, 'pop+bob', 'monita', 330, 760, 420, { cara: 'tierna', izq: 'cintura', der: 'cel' }), sello(7.6, 8.9, 770, 830, '❌', '#E0262E', 130, 8),
  sub(7.9, 8.9, 'slideU', 80, 1280, 900, 'Tienes derecho a que sepan <b>dónde estás</b>.', 46),
  esc(8.9, 10.2, ROSA), cap(8.9, 10.2, 'pop+wobble', 90, 560, 900, 'Guárdalo. <span class="hl">Ojalá nunca lo necesites</span> 🙏', 80, -2, 'text-align:center'),
  emo(9.1, 10.2, 'pop+hop', 470, 1050, 160, '🔖'),
  cierre(10.2, 12.4, AMAR, 'Ten a la mano a quién llamar'),
].join('') },

'reel10-abogado-falso': { dur: 12.6, tema: 'Penal · Civil · Familiar', html: [
  esc(0, 2.1, AMAR), cap(0, 2.1, 'pop+wobble', 80, 300, 920, '¿Tu “abogado” <span class="hl">es real</span>? 🕵️‍♀️', 92, -2, 'text-align:center'),
  sub(.3, 2.1, 'slideU', 210, 600, 660, 'revísalo en 30 segundos ⏱️', 50, '#fff', 2),
  ch(.15, 2.1, 'pop+hop', 'monita', 330, 800, 420, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }),
  esc(2.1, 4.1, ROSA), emo(2.1, 4.1, 'stamp', 90, 290, 150, '🚩', -10), cap(2.2, 4.1, 'slideR', 260, 300, 760, 'Te pide depositar a una <span class="hl">cuenta personal</span>, sin recibo', 60, 2),
  ch(2.3, 4.1, 'pop+shake', 'monita', 330, 800, 420, { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }),
  esc(4.1, 6.1, LILA), emo(4.1, 6.1, 'stamp', 90, 290, 150, '🚩', -10), cap(4.2, 6.1, 'slideR', 260, 300, 760, 'Te <span class="hl">“garantiza”</span> que vas a ganar', 64, -2),
  ch(4.3, 6.1, 'pop+bob', 'monita', 330, 800, 420, { cara: 'ceja', izq: 'cintura', der: 'alto' }), sub(4.8, 6.1, 'slideU', 80, 1330, 900, 'Nadie serio puede prometer un resultado.', 46),
  esc(6.1, 8.1, AZUL), emo(6.1, 8.1, 'stamp', 90, 290, 150, '🚩', -10), cap(6.2, 8.1, 'slideR', 260, 300, 760, 'No te da su <span class="hl">número de cédula</span>', 64, 2),
  ch(6.3, 8.1, 'pop+bob', 'monita', 330, 800, 420, { cara: 'harta', izq: 'cintura', der: 'cintura', fx: ['enojo'] }),
  esc(8.1, 10.4, VERDE), emo(8.1, 10.4, 'stamp', 90, 290, 150, '✅', -10), cap(8.2, 10.4, 'slideR', 260, 300, 760, 'Búscalo en el <span class="hl">Registro Nacional de Profesionistas</span> (SEP)', 58, -2),
  ch(8.3, 10.4, 'pop+hop', 'monita', 600, 820, 380, { cara: 'orgullo', izq: 'cintura', der: 'pulgar', fx: ['chispas'] }),
  sub(8.8, 10.4, 'slideL', 80, 900, 520, 'con su nombre o su cédula 🔎<br>(y sí: la nuestra también 😉)', 44, '#fff', -2),
  cierre(10.4, 12.6, AMAR, 'Abogada con cédula y 32 años de experiencia'),
].join('') },

'reel11-ex-sin-dinero': { dur: 12.2, tema: 'Familiar', html: [
  esc(0, 2.2, ROSA), cap(0, 2.2, 'pop', 80, 300, 920, 'Tu ex: “no tengo dinero <span class="hl">para la pensión</span>” 🥲', 76, -2),
  ch(.2, 2.2, 'pop+bob', 'papa', 340, 800, 400, { cara: 'llora', izq: 'mejilla', der: 'abajo' }),
  esc(2.2, 5.6, LILA), cap(2.2, 5.6, 'pop+wobble', 80, 260, 640, 'También tu ex:', 76, -3),
  ...[['✈️ Mazatlán con los compas', 2.6, 60, 470, -5], ['👟 tenis de $4,000', 3.3, 420, 640, 4], ['🛻 troca nueva', 4.0, 80, 810, 3], ['🍻 fiesta todos los findes', 4.7, 300, 980, -4]].map(([t, s, x, y, r]) => sub(s, 5.6, 'pop', x, y, 620, t, 54, '#fff', r)),
  ch(2.4, 5.6, 'pop+shake', 'monita', 680, 1150, 300, { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }),
  esc(5.6, 8.0, AZUL), flash(6.0), flash(6.7), flash(7.3),
  ch(5.6, 8.0, 'pop+bob', 'monita', 300, 720, 480, { cara: 'guino', izq: 'cintura', der: 'cel', fx: ['chispas'] }),
  sello(6.0, 8.0, 80, 380, '📸 CAPTURA', VINO, 90, -8), sello(6.7, 8.0, 420, 540, '📸 CAPTURA', VINO, 90, 6),
  sub(7.3, 8.0, 'slideU', 80, 1380, 900, 'Guárdalas <b>con fecha</b> 📅', 52),
  esc(8.0, 10.0, VERDE), cap(8.0, 10.0, 'slideL', 70, 300, 940, 'Lo que publica <span class="hl">puede servir como prueba</span> de cómo vive', 68, -2),
  ch(8.1, 10.0, 'pop+hop', 'monita', 600, 830, 400, { cara: 'orgullo', izq: 'cintura', der: 'carpeta' }),
  sub(8.6, 10.0, 'slideU', 70, 860, 500, 'La pensión se fija con lo que gana… <b>o puede ganar</b>.', 46, '#fff', -2),
  cierre(10.0, 12.2, AMAR, 'Que a tus hijos no les falte'),
].join('') },

'reel12-le-preste-a-mi-compa': { dur: 11.8, tema: 'Civil', html: [
  esc(0, 2.0, AZUL), cap(0, 2.0, 'pop+wobble', 80, 330, 920, 'Storytime: le presté <span class="hl">$5,000</span> a mi compa 💸', 82, -2),
  ch(.2, 2.0, 'pop+hop', 'monita', 330, 800, 420, { cara: 'feliz', izq: 'cintura', der: 'cel' }),
  esc(2.0, 6.6, CORAL), tel(2.0, 6.6, '👤 Mi compa 🤝'),
  burbuja(2.3, 6.6, 1, 470, 'ahí va la transferencia 💸', '6:02 p.m.'), burbuja(2.9, 6.6, 0, 640, 'gracias carnal 🙏 te pago el viernes', '6:03 p.m.'),
  A(3.6, 6.6, 'pop', 'left:0;right:0;top:830px;text-align:center;z-index:8', `<span class="g" style="font-size:40px;background:${AM};border:4px solid ${T};border-radius:20px;padding:4px 20px">EL VIERNES</span>`),
  burbuja(3.9, 6.6, 1, 900, '¿cómo vamos? 👀', '7:40 p.m.'), A(4.5, 6.6, 'pop', 'right:130px;top:1040px;z-index:8;font:700 30px Inter;color:#4F7FC9', '✓✓ Visto'),
  A(5.0, 6.6, 'pop', 'left:0;right:0;top:1110px;text-align:center;z-index:8', `<span class="g" style="font-size:40px;background:${AM};border:4px solid ${T};border-radius:20px;padding:4px 20px">UN MES DESPUÉS</span>`),
  burbuja(5.3, 6.6, 0, 1190, '¿cuál dinero? 🤨', '11:59 p.m.'),
  ch(5.6, 6.6, 'pop+shake', 'monita', 720, 1260, 300, { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }, 0, 9),
  esc(6.6, 9.6, VERDE), cap(6.6, 9.6, 'pop', 80, 300, 560, 'Por eso:', 90, -3),
  ...[['✍️ pagaré o recibo firmado', 7.0, 520], ['🧾 guarda la transferencia', 7.6, 680], ['💬 no borres los mensajes', 8.2, 840]].map(([t, s, y]) => sub(s, 9.6, 'slideL', 70, y, 640, t, 50, '#fff', -1)),
  ch(6.8, 9.6, 'pop+hop', 'monita', 650, 960, 380, { cara: 'orgullo', izq: 'cintura', der: 'pluma', fx: ['chispas'] }),
  cierre(9.6, 11.8, AMAR, '¿Ya te pasó? Lo revisamos contigo'),
].join('') },

'reel13-12-uvas': { dur: 12.4, tema: 'Año Nuevo', html: [
  esc(0, 1.9, VERDE), confeti(0, 1.9), cap(0, 1.9, 'pop+wobble', 80, 330, 920, '12 uvas = <span class="hl">12 propósitos legales</span> para 2027 🍇', 80, -2, 'text-align:center'),
  ch(.2, 1.9, 'pop+hop', 'monita', 330, 820, 420, { cara: 'feliz', izq: 'aplaude', der: 'aplaude', fx: ['chispas'] }),
  esc(1.9, 10.3, LILA, false),
  ...['haz tu testamento', 'junta tus papeles', 'préstamos: por escrito', 'pensión al corriente', 'revisa tu escritura', 'registra a tu bebé', 'guarda el IMEI', 'lee antes de firmar', 'no seas aval a ciegas', 'cambia contraseñas', 'pregunta a tiempo', 'cuídate tú también 💚'].map((t, i) =>
    A(1.9 + i * .6, 10.3, 'pop', `left:${70 + (i % 2) * 480}px;top:${300 + Math.floor(i / 2) * 175}px;width:460px;z-index:6`,
      `<div style="display:flex;align-items:center;gap:14px"><span class="br" style="flex:none;width:100px;height:100px;border-radius:50%;border:6px solid ${T};background:radial-gradient(circle at 35% 30%,#C8A6F0,#7B4BB8 70%);color:#fff;font-size:50px;display:inline-flex;align-items:center;justify-content:center;box-shadow:6px 6px 0 ${T}">${i + 1}</span><span class="g" style="font-size:42px;background:#fff;border:4px solid ${T};border-radius:18px;padding:6px 14px;color:${T}">${t}</span></div>`, i % 2 ? 2 : -2)),
  A(1.9, 10.3, '', `left:0;right:0;top:1360px;height:12px;z-index:5`, ''),
  sello(9.3, 10.3, 220, 1380, '¿Cuál te falta? 👇', VINO, 72, -4),
  cierre(10.3, 12.4, AMAR, 'Empieza 2027 en orden'),
].join('') },

'reel14-tipos-citatorio': { dur: 11.8, tema: 'Penal · Civil', html: [
  esc(0, 2.0, AMAR), cap(0, 2.0, 'pop+wobble', 80, 330, 920, 'Tipos de personas cuando les llega <span class="hl">un citatorio</span> 📩', 80, -2),
  emo(.2, 2.0, 'pop+wobble', 430, 850, 220, '📩'),
  esc(2.0, 3.9, LILA), cap(2.0, 3.9, 'slideL', 70, 300, 940, '1. La que <span class="hl">lo esconde</span> debajo del colchón 🛏️', 64, -2),
  ch(2.1, 3.9, 'pop+shake', 'vecino', 330, 780, 420, { cara: 'sospecha', izq: 'cintura', der: 'papel' }),
  esc(3.9, 5.8, AZUL), cap(3.9, 5.8, 'slideR', 70, 300, 940, '2. La que <span class="hl">entra en pánico</span> 😱', 70, 2),
  ch(4.0, 5.8, 'pop+shake', 'hijo', 330, 780, 420, { cara: 'grito', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }),
  esc(5.8, 7.7, CORAL), cap(5.8, 7.7, 'slideL', 70, 300, 940, '3. La que lo googlea <span class="hl">a las 3 a.m.</span> 📱', 68, -2),
  ch(5.9, 7.7, 'pop+bob', 'tia', 330, 780, 420, { cara: 'cansada', izq: 'abajo', der: 'cel', fx: ['zzz'] }), sub(6.4, 7.7, 'pop', 600, 1330, 420, '87 pestañas abiertas', 44, '#fff', 4),
  esc(7.7, 9.6, VERDE), cap(7.7, 9.6, 'slideR', 70, 300, 940, '4. La que lo lee, <span class="hl">anota la fecha</span> y pregunta ✨', 64, 2),
  ch(7.8, 9.6, 'pop+hop', 'monita', 330, 780, 420, { cara: 'orgullo', izq: 'cintura', der: 'pulgar', fx: ['chispas'] }), sello(8.4, 9.6, 560, 1300, 'SÉ ESTA 👑', VINO, 80, -8),
  cierre(9.6, 11.8, AMAR, '¿Te llegó uno? Lo leemos contigo'),
].join('') },

'reel15-grupo-de-la-familia': { dur: 12.2, tema: 'Civil', html: [
  esc(0, 2.1, AZUL), cap(0, 2.1, 'pop+wobble', 80, 300, 920, 'Cuando el abuelo <span class="hl">no dejó testamento</span>… y existe el grupo de la familia 📱', 70, -2),
  ch(.2, 2.1, 'pop+bob', 'monita', 330, 840, 400, { cara: 'shock', izq: 'cintura', der: 'cel', fx: ['sudor'] }),
  esc(2.1, 6.6, ROSA), tel(2.1, 6.6, '👨‍👩‍👧‍👦 Familia 💕 (87)', '#6B1E2E'),
  ...[['Tía Lupe', 'la casa es mía, yo lo cuidé 🏠'], ['Primo', 'él me prometió la troca 🛻'], ['Tío', '¿y si la vendemos ya? 💸'], ['Prima', 'ya contraté abogado 😤'], ['Abuela', '🙏🙏🙏'], ['Cuñado', 'yo sé de leyes, demándenlos']].map(([q, t], i) =>
    A(2.4 + i * .6, 6.6, 'slideL', `left:120px;top:${470 + i * 160}px;width:760px;z-index:7`, `<div style="background:#fff;border:5px solid ${T};border-radius:26px 26px 26px 8px;padding:10px 22px;font:600 36px/1.25 Inter;color:${T};box-shadow:7px 7px 0 ${T}"><b style="color:${['#C0504D', '#3D8B6E', '#4F7FC9', '#B5408F', '#9A7B5A', '#D4A23A'][i]}">${q}</b><br>${t}</div>`)),
  ch(5.2, 6.6, 'pop+hop', 'monita', 740, 1250, 280, { cara: 'risa', izq: 'cintura', der: 'palomitas' }, 0, 9),
  esc(6.6, 9.3, LILA), cap(6.6, 9.3, 'slideL', 70, 300, 940, 'Sin testamento se hace un <span class="hl">intestado</span>: la ley dice quién hereda', 66, -2),
  ch(6.7, 9.3, 'pop+bob', 'monita', 600, 820, 400, { cara: 'ceja', izq: 'cintura', der: 'carpeta' }), sub(7.3, 9.3, 'slideU', 70, 880, 500, 'y entre más pronto, <b>menos pleitos</b>', 46, '#fff', -2),
  esc(9.3, 10.2, AMAR), cap(9.3, 10.2, 'stamp', 90, 640, 900, 'Haz tu testamento. <span class="hl">Tu familia te lo va a agradecer</span> 💛', 72, -2, 'text-align:center'),
  cierre(10.2, 12.4, VERDE, 'Que la herencia no separe a tu familia'),
].join('') },
};
REELS['reel15-grupo-de-la-familia'].dur = 12.4;

// ---------- motor ----------
const motor = `<script>
const cl = v => Math.max(0, Math.min(1, v)), eo = p => 1 - Math.pow(1 - p, 3);
const back = p => { const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); };
window.setT = (t) => {
  document.querySelectorAll('[data-s]').forEach(el => {
    const s = +el.dataset.s, e = +el.dataset.e; const vis = t >= s && t < e;
    el.style.display = vis ? '' : 'none'; if (!vis) return; const k = t - s;
    let tx = 0, ty = 0, sc = 1, rot = +el.dataset.r || 0, op = 1;
    for (const a of el.dataset.a.split('+')) {
      if (a === 'pop') { const p = cl(k / .38); sc *= p === 0 ? 0.001 : back(p); }
      if (a === 'stamp') { const p = eo(cl(k / .28)); sc *= 2.3 - 1.3 * p; op *= cl(k / .12); rot += (1 - p) * -18; }
      if (a === 'slideL') { const p = back(cl(k / .42)); tx += (1 - p) * -1250; }
      if (a === 'slideR') { const p = back(cl(k / .42)); tx += (1 - p) * 1250; }
      if (a === 'slideU') { const p = back(cl(k / .42)); ty += (1 - p) * 700; }
      if (a === 'punch') { const p = eo(cl(k / .3)); sc *= 1.12 - .12 * p; }
      if (a === 'flash') op = 1 - cl(k / .3);
      if (a === 'bob') ty += Math.sin(t * 6 + s) * 10;
      if (a === 'hop') ty += -Math.abs(Math.sin(t * 5.5 + s)) * 26;
      if (a === 'shake') { tx += Math.sin(t * 61) * 7; rot += Math.sin(t * 47) * 2.2; }
      if (a === 'wobble') rot += Math.sin(t * 5 + s) * 3;
      if (a === 'pulse') sc *= 1 + .035 * Math.sin(t * 9);
      if (a === 'dots') el.style.backgroundPosition = (t * 60) + 'px ' + (t * 60) + 'px';
      if (a === 'fall') { ty += (k * 900) % 2400; rot += k * 220; }
    }
    el.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + sc + ') rotate(' + rot + 'deg)';
    el.style.opacity = op;
  });
};
</script>`;

module.exports = { REELS };
if (require.main === module) (async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const FPS = 30; const modo = process.argv[3];
  for (const [n, { dur, html }] of Object.entries(REELS)) {
    if (process.argv[2] && process.argv[2] !== 'todos' && !n.startsWith(process.argv[2])) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}<div class="p">${html}${marca()}</div>${motor}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(600);
    if (modo === 'cuadros') { const ts = [1.5]; for (let x = 2.0; x < dur; x += 2.2) ts.push(+(x + 1.3).toFixed(1)); ts.push(dur - .4);
      for (const t of ts.filter(t => t < dur)) { await p.evaluate(t => window.setT(t), t); await p.screenshot({ path: `chk26-${n}-${t}.jpg`, type: 'jpeg', quality: 70 }); } console.log(n, 'cuadros', ts.join(' ')); continue; }
    const dir = `frames26_${n}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    const N = Math.round(dur * FPS);
    for (let f = 0; f < N; f++) { await p.evaluate(t => window.setT(t), f / FPS); await p.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 88 }); }
    execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.jpg -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -movflags +faststart ${OUT}${n}.mp4`);
    await p.evaluate(t => window.setT(t), 1.6); await p.screenshot({ path: `${OUT}${n}-portada.png` });
    fs.rmSync(dir, { recursive: true, force: true });
    console.log(n, N, 'frames');
  }
  await b.close();
})();
