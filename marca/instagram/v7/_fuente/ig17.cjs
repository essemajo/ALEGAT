// v17 — Memes de la monita: humor, ternura, movimiento y un dato útil. Formatos de meme variados.
const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs');
const { doo, logo } = require('./comun12.cjs');
const OUT = '/home/user/alegato/marca/instagram/v17/';
const W = 1080, H = 1350, T = '#2A2420', VINO = '#6B1E2E', AM = '#FFE14D', ROSA = '#FF8FB8';
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .1 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:wght@700;800&family=Instrument+Serif:ital@1&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden}.ab{position:absolute}
.br{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.015em;line-height:1.05}.is{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;letter-spacing:0}.g{font-family:Gaegu;font-weight:700;line-height:1.05}
</style>`;
const grano = `<svg class="ab" style="inset:0;z-index:20;pointer-events:none;mix-blend-mode:multiply" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const MON = (x, y, w, o, rot = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${rot}deg)">${lic(o)}</div>`;
const pill = (t, bg, c, borde = T) => `<span style="display:inline-block;font:700 24px Inter;letter-spacing:.06em;padding:8px 18px;border-radius:30px;background:${bg};color:${c};border:3px solid ${borde};margin-right:10px">${t}</span>`;
const tags = (a, b) => `<div class="ab" style="left:56px;top:54px;z-index:6">${pill(a, '#fff', T)}${pill(b, VINO, '#fff', VINO)}</div>`;
const D = (t, x, y, s, c, r = 0) => doo(t, x, y, s, c, r, ['estrella', 'corazon', 'flor', 'chispa'].includes(t) ? c : undefined);
// estallido de cómic
const boom = (x, y, r, c, txt = '', fs = 40, rot = -8) => { const pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * .72 : r; return `${r + Math.cos(a) * rr},${r + Math.sin(a) * rr}`; }).join(' ');
  return `<div class="ab" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;z-index:7;transform:rotate(${rot}deg)"><svg width="${r * 2}" height="${r * 2}" style="position:absolute;inset:0;overflow:visible"><g filter="url(#lapiz)"><polygon points="${pts}" fill="${c}" stroke="${T}" stroke-width="5"/></g></svg><div class="br" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${fs}px;color:${T};padding:${r * .3}px">${txt}</div></div>`; };
// líneas de movimiento
const vel = (x, y, s = 1, rot = 0) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:2;transform:rotate(${rot}deg)" width="${120 * s}" height="${90 * s}" viewBox="0 0 120 90"><g filter="url(#lapiz)" stroke="${T}" stroke-width="5" stroke-linecap="round"><path d="M10 15 h70 M30 45 h85 M10 75 h60"/></g></svg>`;
const confeti = (x0, y0, w, h, n = 40) => Array.from({ length: n }, (_, i) => { const x = x0 + (i * 137) % w, y = y0 + (i * 89) % h, c = [AM, ROSA, '#7FB4FF', '#7CDBA8', '#FF8A65'][i % 5]; return `<div class="ab" style="left:${x}px;top:${y}px;width:${14 + i % 3 * 4}px;height:${8 + i % 2 * 6}px;background:${c};border:2px solid ${T};border-radius:3px;transform:rotate(${i * 37}deg);z-index:2"></div>`; }).join('');
const gotas = (x0, y0, w, h, n = 30) => Array.from({ length: n }, (_, i) => `<div class="ab" style="left:${x0 + (i * 131) % w}px;top:${y0 + (i * 71) % h}px;width:5px;height:26px;background:#5B7BB5;border-radius:4px;transform:rotate(12deg);opacity:.75;z-index:2"></div>`).join('');
const dato = (txt, bottom = 104, titulo = '✔ lo que sí debes saber:') => `<div class="ab" style="left:50px;right:50px;bottom:${bottom}px;z-index:9;background:#fff;border:5px solid ${T};border-radius:26px;box-shadow:9px 9px 0 ${T};padding:18px 26px"><div class="g" style="font-size:32px;color:${VINO}">${titulo}</div><div style="font:500 29px/1.3 Inter;color:${T}">${txt}</div></div>`;
const cta = (t, bottom, bg = AM, right = 56, extra = '') => `<div class="ab g" style="right:${right}px;bottom:${bottom}px;${extra}z-index:10;font-size:33px;background:${bg};color:${T};border:4px solid ${T};border-radius:40px;padding:6px 22px;transform:rotate(-4deg)">${t}</div>`;
const titulo = (html, top = 130, fs = 64, c = T) => `<div class="ab br" style="left:56px;right:56px;top:${top}px;font-size:${fs}px;color:${c};z-index:6">${html}</div>`;
const fin = (c = T) => `${logo(c, 40)}${grano}`;

const PIEZAS = {
// 1 ─ Las 4 etapas de recibir un citatorio (cómic de 4 cuadros)
'01-etapas-citatorio': () => { const cuadro = (i, x, y, bg, txt, o, extra = '') => `<div class="ab" style="left:${x}px;top:${y}px;width:470px;height:375px;background:${bg};border:5px solid ${T};border-radius:24px;overflow:hidden;z-index:2;box-shadow:7px 7px 0 ${T}">
    <div class="ab br" style="left:16px;top:12px;width:56px;height:56px;border-radius:50%;background:#fff;border:4px solid ${T};display:flex;align-items:center;justify-content:center;font-size:32px;z-index:5">${i}</div>
    <div class="ab g" style="left:84px;top:18px;right:14px;font-size:36px;color:${T};z-index:5">${txt}</div>${extra}
    <div class="ab" style="left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.w * 1.4}px;z-index:3;transform:rotate(${o.r || 0}deg)">${lic(o.o)}</div></div>`;
  return `<div class="p" style="background:#FFD23F">${tags('MEME LEGAL', 'CIVIL · PENAL')}
  ${titulo(`Las 4 etapas de recibir <span class="is" style="color:${VINO}">un citatorio:</span>`, 120, 58)}
  ${cuadro(1, 52, 285, '#fff', 'ay, una cartita 💌', { x: 140, y: 90, w: 210, o: { cara: 'feliz', izq: 'abajo', der: 'papel' } })}
  ${cuadro(2, 556, 285, '#7FB4FF', 'la leo…', { x: 140, y: 90, w: 210, o: { cara: 'shock', izq: 'mejilla', der: 'papel', fx: ['sudor'] }, r: -4 }, vel(40, 160, .8, 180) + vel(330, 170, .8))}
  ${cuadro(3, 52, 685, '#C9A2FF', 'modo telenovela 😭', { x: 120, y: 110, w: 220, o: { cara: 'llora', izq: 'mejilla', der: 'mejilla', piernas: 'sentada' }, r: 8 }, gotas(10, 70, 450, 300, 18))}
  ${cuadro(4, 556, 685, '#7CDBA8', '…le escribo a mi abogada 💅', { x: 130, y: 90, w: 220, o: { cara: 'guino', izq: 'cintura', der: 'cel', salto: true, fx: ['chispas'] } }, confeti(10, 80, 450, 300, 16))}
  ${dato('Un citatorio trae <b>fecha, hora y lugar</b>. Léelo con calma, anota la fecha y no lo ignores: ignorarlo sí puede complicar las cosas.', 104)}
  ${cta('¿en qué etapa vas? 👇', 1075, ROSA, 60)}${fin()}</div>`; },

// 2 ─ El chat de las 11:48 p.m.
'02-chat-firmita': () => { const msg = (t, hora, yo, extra = '') => `<div style="display:flex;justify-content:${yo ? 'flex-end' : 'flex-start'};margin:14px 0"><div style="max-width:78%;background:${yo ? '#DCF8C6' : '#fff'};border:4px solid ${T};border-radius:${yo ? '26px 26px 6px 26px' : '26px 26px 26px 6px'};padding:14px 22px;font:500 34px/1.25 Inter;color:${T};box-shadow:5px 5px 0 ${T}">${t}<div style="font:500 20px Inter;color:#6E6762;text-align:right;margin-top:4px">${hora}${yo ? ' ✓✓' : ''}</div>${extra}</div></div>`;
  return `<div class="p" style="background:#7CDBA8">${tags('MEME LEGAL', 'CIVIL')}
  ${titulo(`Nadie:<br><span style="opacity:.55">Absolutamente nadie:</span><br>Tu ex a las 11:48 p.m.:`, 118, 56)}
  <div class="ab" style="left:56px;right:56px;top:360px;z-index:4">
  ${msg('¿me firmas esto rapidito? 🙏<br>es nomás un formato', '11:48 p.m.', false)}
  ${msg('claro 😊 mándamelo por correo y mañana lo leo con calma, con café ☕', '11:49 p.m.', true)}
  ${msg('<span style="font-size:44px;letter-spacing:6px">. . .</span>', 'escribiendo', false)}</div>
  ${MON(640, 760, 330, { cara: 'guino', izq: 'cintura', der: 'cel', fx: ['chispas'] }, 4)}
  <div class="ab g" style="left:70px;top:840px;width:520px;font-size:54px;color:${T};z-index:5;transform:rotate(-4deg)">la monita<br>respondiendo<br>con toda la paz 🧘‍♀️</div>
  ${D('corazon', 560, 720, 1.1, ROSA)}${D('estrella', 960, 700, 1.2, AM)}
  ${dato('Lo que te piden firmar <b>con prisa</b> merece leerse <b>con más calma</b>. Nadie te puede obligar a firmar al momento.', 104)}
  ${fin()}</div>`; },

// 3 ─ Expectativa vs realidad: el divorcio
'03-expectativa-realidad': () => `<div class="p" style="background:#fff">${tags('MEME LEGAL', 'FAMILIAR')}
  ${titulo(`Lo que crees del divorcio <span class="is" style="color:${VINO}">vs. lo que dice la ley:</span>`, 120, 58)}
  <div class="ab" style="left:40px;top:300px;width:490px;height:640px;background:#8FA3C7;border:5px solid ${T};border-radius:26px;overflow:hidden;box-shadow:7px 7px 0 ${T}">${gotas(0, 60, 490, 560, 26)}
    <div class="ab br" style="left:0;right:0;top:20px;text-align:center;font-size:40px;color:#fff;z-index:5">LO QUE CREES</div>
    <div class="ab g" style="left:20px;right:20px;top:80px;text-align:center;font-size:40px;color:#fff;z-index:5">“si no me firma,<br>no me puedo divorciar” 🌧️</div>
    <div class="ab" style="left:120px;top:230px;width:260px;height:364px;z-index:3">${lic({ cara: 'llora', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] })}</div></div>
  <div class="ab" style="left:550px;top:300px;width:490px;height:640px;background:${AM};border:5px solid ${T};border-radius:26px;overflow:hidden;box-shadow:7px 7px 0 ${T}">${confeti(0, 230, 490, 400, 24)}
    <div class="ab br" style="left:0;right:0;top:20px;text-align:center;font-size:40px;color:${T};z-index:5">LO QUE DICE LA LEY</div>
    <div class="ab g" style="left:20px;right:20px;top:80px;text-align:center;font-size:40px;color:${T};z-index:5">“no necesitas<br>su firma” ✨</div>
    <div class="ab" style="left:110px;top:220px;width:270px;height:378px;z-index:3">${lic({ cara: 'feliz', izq: 'arriba', der: 'arriba', salto: true, fx: ['chispas'] })}</div></div>
  ${boom(540, 640, 70, ROSA, 'VS', 46, -10)}
  ${dato('En México puedes pedir el divorcio <b>aunque la otra persona no quiera</b> (divorcio sin expresión de causa). Lo que sí se acuerda o lo decide un juez: hijos, pensión y bienes.', 104)}
  ${fin()}</div>`,

// 4 ─ Nivel de calma según lo que tienes por escrito
'04-nivel-de-calma': () => { const fila = (y, bg, nivel, txt, o, emo) => `<div class="ab" style="left:50px;right:50px;top:${y}px;height:250px;background:${bg};border:5px solid ${T};border-radius:26px;box-shadow:7px 7px 0 ${T};overflow:visible;z-index:2">
    <div class="ab br" style="left:28px;top:26px;font-size:30px;color:${T};background:#fff;border:3px solid ${T};border-radius:20px;padding:4px 14px">${nivel}</div>
    <div class="ab g" style="left:28px;top:86px;width:560px;font-size:50px;color:${T}">${txt}</div>
    <div class="ab" style="right:120px;top:-30px;width:190px;height:266px;z-index:3">${lic(o)}</div>
    <div class="ab" style="right:24px;top:70px;font-size:80px">${emo}</div></div>`;
  return `<div class="p" style="background:#C9A2FF">${tags('MEME LEGAL', 'CIVIL')}
  ${titulo(`Nivel de calma según <span class="is" style="color:${VINO}">lo que tienes por escrito:</span>`, 120, 58)}
  ${fila(300, '#FF8A65', 'CALMA 0%', '“me lo prometió<br>de palabra”', { cara: 'grito', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }, '😱')}
  ${fila(570, AM, 'CALMA 50%', '“tengo los<br>mensajes de WhatsApp”', { cara: 'preocupa', izq: 'abajo', der: 'cel' }, '😬')}
  ${fila(840, '#7CDBA8', 'CALMA 100%', '“contrato firmado<br>y con mi copia”', { cara: 'sorbe', izq: 'cintura', der: 'cafe', pijama: true, saco: '#FF8FB8', fx: ['corazones'] }, '😌')}
  <div class="ab g" style="left:60px;right:60px;bottom:96px;text-align:center;font-size:36px;color:${T};z-index:5;background:#fff;border:4px solid ${T};border-radius:22px;padding:10px 16px">💡 lo de palabra también cuenta… pero <b>lo escrito se prueba mucho más fácil</b></div>
  ${fin()}</div>`; },

// 5 ─ POV 3 a.m. (ternura)
'05-pov-3am': () => `<div class="p" style="background:#2B3570">${Array.from({ length: 26 }, (_, i) => D(i % 3 ? 'chispa' : 'estrella', (i * 173) % 1000 + 20, 330 + (i * 97) % 640, .6 + (i % 3) * .2, i % 2 ? AM : '#fff', i * 13)).join('')}
  <div class="ab" style="right:80px;top:330px;width:130px;height:130px;border-radius:50%;background:#FFF1C9;box-shadow:0 0 80px #FFF1C988;z-index:1"></div>
  ${tags('POV', 'TERNURITA')}
  ${titulo(`POV: le cuentas tu problema <span class="is" style="color:${AM}">a la monita a las 3 a.m.</span>`, 120, 60, '#FFF8EC')}
  <div class="ab" style="left:60px;top:430px;width:560px;z-index:6;background:#fff;border:5px solid ${T};border-radius:34px 34px 34px 8px;padding:26px 30px;box-shadow:8px 8px 0 ${AM};transform:rotate(-2deg)"><div class="g" style="font-size:54px;color:${T}">cuéntame todo…<br>pero tápate, toma<br>tu tecito y mañana<br>lo vemos con calma 🤍</div></div>
  ${MON(560, 600, 440, { cara: 'tierna', izq: 'mejilla', der: 'mejilla', pijama: true, saco: '#FF8FB8', fx: ['corazones'] })}
  <div class="ab" style="left:-40px;top:1020px;width:1160px;height:120px;background:#FFE3EE;border-top:5px solid ${T};border-radius:60% 60% 0 0;z-index:4"></div>
  ${dato('Los problemas de noche se ven más grandes. Escríbelos, guarda tus papeles juntos y <b>pide orientación de día</b>, con la cabeza descansada.', 104, '🌙 un consejo de la monita:')}
  ${fin('#FFF8EC')}</div>`,

// 6 ─ Starter pack: cosas que la monita cuida más que su vida
'06-starter-pack': () => { const it = (x, y, emo, txt, bg, r) => `<div class="ab" style="left:${x}px;top:${y}px;width:300px;height:200px;background:${bg};border:5px solid ${T};border-radius:24px;box-shadow:6px 6px 0 ${T};transform:rotate(${r}deg);z-index:3;text-align:center"><div style="font-size:84px;margin-top:10px">${emo}</div><div class="g" style="font-size:36px;color:${T}">${txt}</div></div>`;
  return `<div class="p" style="background:${ROSA}">${tags('STARTER PACK', 'VIDA ADULTA')}
  ${titulo(`Cosas que la monita cuida <span class="is" style="color:${VINO}">más que su vida:</span>`, 120, 60)}
  ${it(50, 320, '🪪', 'la INE (y su copia)', '#fff', -4)}${it(390, 300, '📜', 'acta de nacimiento', AM, 3)}${it(730, 320, '🏠', 'escrituras', '#7FB4FF', -2)}
  ${it(50, 560, '🧾', 'recibos de todo', '#7CDBA8', 3)}${it(390, 560, '📱', 'capturas de pantalla', '#fff', -3)}${it(730, 560, '🥡', 'el tupper de la abuela', '#FF8A65', 4)}
  ${MON(380, 790, 330, { cara: 'enamora', izq: 'carpeta', der: 'corazon', fx: ['corazones'] })}
  <div class="ab g" style="left:60px;top:860px;width:330px;font-size:46px;color:${T};z-index:5;transform:rotate(-5deg)">mis tesoros<br>✨🫶</div>
  <div class="ab g" style="right:50px;top:900px;width:260px;font-size:36px;color:${T};z-index:5;transform:rotate(5deg)">(el tupper es<br>sagrado, ni modo)</div>
  ${dato('Ten <b>copias de tus documentos importantes</b> en papel y en la nube. Cuando surge un problema, tenerlos a la mano ahorra días.', 104)}
  ${fin()}</div>`; },
};

(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const [n, f] of Object.entries(PIEZAS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${f()}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${OUT}${n}.png` }); console.log(n);
  }
  await b.close();
})();
