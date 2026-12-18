const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v7/';
const marca = (l, o) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M58.2 14 L60.6 14 L31.61 97.5 Q30.9 101.5 35.5 101.5 L39.5 101.5 L39.5 103.5 L19.5 103.5 L19.5 101.5 L24 101.5 Q28.6 101.5 29.21 97.5 Z" fill="${l}"/><path d="M58.2 14 L63 14 L90.35 97.5 Q91.2 101.5 96 101.5 L101 101.5 L101 103.5 L74 103.5 L74 101.5 L76.5 101.5 Q80 101.5 80.56 97.5 Z" fill="${l}"/><g fill="${o}"><path d="M60.6 4.4 L62.8 7.6 L60.6 10.8 L58.4 7.6 Z"/><rect x="12" y="59.3" width="96" height="1.8"/><path d="M7 81.9 Q8 88.8 17 89.1 Q26 88.8 27 81.9 Z M93 81.9 Q94 88.8 103 89.1 Q112 88.8 113 81.9 Z"/></g><g stroke="${o}" fill="none" stroke-width=".8"><path d="M17 61 L7.4 81 M17 61 L26.6 81 M103 61 L93.4 81 M103 61 L112.6 81 M5.6 81 H28.4 M91.6 81 H114.4"/></g></svg>`;
const logo = (c = '#8f867a') => `<div style="position:absolute;left:0;right:0;bottom:50px;display:flex;justify-content:center;align-items:center;gap:12px;color:${c};opacity:.9"><div style="width:52px;height:52px">${marca(c, c)}</div><span style="font-family:Cinzel;font-weight:600;letter-spacing:.16em;font-size:28px">AMPARA</span></div>`;
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="arrugado"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="4" seed="8"/><feDiffuseLighting lighting-color="#fff" surfaceScale="2.2"><feDistantLight azimuth="45" elevation="58"/></feDiffuseLighting></filter></svg>`;
const arrugado = (bg) => `<div style="position:absolute;inset:0;background:${bg}"></div><svg style="position:absolute;inset:0;opacity:.5;mix-blend-mode:multiply" width="1080" height="1350"><rect width="100%" height="100%" filter="url(#arrugado)"/></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:opsz,wght@12..96,700;12..96,800&family=Gaegu:wght@700&family=Instrument+Serif:ital@1&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:1080px;height:1350px;position:relative;overflow:hidden}
.mano{font-family:Gaegu;font-weight:700;color:${C.tinta}}.h{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.03em;line-height:.98;color:${C.tinta}}
.s{font-family:'Instrument Serif';font-style:italic}.ab{position:absolute}
.sticker{position:absolute;font-family:Gaegu;font-weight:700;background:#fff;border:4px solid ${C.tinta};border-radius:18px;padding:10px 22px;box-shadow:6px 6px 0 ${C.tinta}}
</style>`;
const M = (x, y, w, opts, extra = '') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;${extra}">${lic(opts)}</div>`;
const rayas = (x, y, c = C.tinta) => `<svg class="ab" style="left:${x}px;top:${y}px" width="120" height="120" viewBox="0 0 120 120"><g filter="url(#lapiz)" ${L} stroke="${c}" stroke-width="7"><path d="M20 60 h30 M30 25 l22 18 M30 95 l22 -18"/></g></svg>`;
const confeti = () => Array.from({ length: 46 }, (_, i) => { const x = (i * 197) % 1040, y = (i * 113) % 640 + 380, c = [C.mostaza, C.vino, C.anil, C.rosa, C.verde][i % 5], r = (i * 37) % 180; return `<div class="ab" style="left:${x}px;top:${y}px;width:${i % 3 ? 16 : 26}px;height:${i % 3 ? 30 : 12}px;background:${c};transform:rotate(${r}deg);border-radius:3px"></div>`; }).join('');
const q = (t, c = C.vino) => `<span class="s" style="font-size:1.08em;color:${c}">“${t}”</span>`;
const T = (x, y, w, size, html, extra = '') => `<div class="h ab" style="left:${x}px;top:${y}px;width:${w}px;font-size:${size}px;${extra}">${html}</div>`;
const G = (x, y, size, html, extra = '') => `<div class="mano ab" style="left:${x}px;top:${y}px;font-size:${size}px;line-height:1.05;${extra}">${html}</div>`;
const card = (y, html, extra = '') => `<div class="ab" style="left:70px;right:70px;top:${y}px;background:#fff;border:4px solid ${C.tinta};border-radius:22px;box-shadow:8px 8px 0 ${C.tinta};padding:22px 32px;${extra}"><div style="font-family:Gaegu;font-weight:700;font-size:36px;color:${C.vino};margin-bottom:4px">✔ lo que sí debes saber:</div><div style="font-family:Inter;font-weight:500;font-size:32px;line-height:1.3;color:${C.tinta}">${html}</div></div>`;
const POSES = [
  ['modo: leí la letra chiquita', { izq: 'cintura', der: 'lupa', cara: 'sospecha' }],
  ['plot twist', { izq: 'mejilla', der: 'mejilla', cara: 'grito', fx: ['sudor'] }],
  ['¿me lo repites?', { izq: 'abajo', der: 'barbilla', cara: 'piensa', fx: ['pregunta'], tilt: 8 }],
  ['traigo chisme legal', { izq: 'boca', der: 'palomitas', cara: 'tierna' }],
  ['no firmo eso', { izq: 'cintura', der: 'alto', cara: 'enojada', fx: ['enojo'] }],
  ['¡todo en orden!', { izq: 'cintura', der: 'pulgar', cara: 'guino', fx: ['chispas'] }],
  ['3 a.m. revisando', { izq: 'papel', der: 'lupa', cara: 'cansada', pijama: true, saco: '#9DB7E0', fx: ['zzz'] }],
  ['me voy al juzgado', { izq: 'saluda', der: 'portafolio', cara: 'orgullo', piernas: 'corre', lentes: true }],
  ['¿neta firmaste?', { izq: 'palma', der: 'palma', cara: 'ceja', piernas: 'cruzadas' }],
  ['caso cerrado ✨', { izq: 'corazon', der: 'corazon', cara: 'enamora', fx: ['corazones'], salto: true }],
  ['¡atención!', { izq: 'cintura', der: 'megafono', cara: 'grito' }],
  ['mis papeles, míos', { izq: 'carpeta', der: 'carpeta', cara: 'sospecha', tilt: -6 }],
];
const chat = (x, y, w, txt, hora) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;background:#DCF8C6;border:4px solid ${C.tinta};border-radius:24px 24px 6px 24px;padding:20px 28px;font-family:Inter;font-weight:500;font-size:40px;line-height:1.25;color:${C.tinta};box-shadow:6px 6px 0 ${C.tinta}">${txt}<div style="text-align:right;font-size:24px;color:#6d8a6a;margin-top:6px">${hora} ✓✓</div></div>`;
const piezas = [
['00-conoce-a-la-monita', `<div class="p" style="background:${C.crema}">
${T(70, 60, 940, 78, `Conoce a la monita de Ampara <span class="s" style="color:${C.vino}">(y sus mil caras)</span>`)}
<div class="ab" style="left:40px;right:40px;top:270px;display:grid;grid-template-columns:repeat(4,1fr);row-gap:8px">
${POSES.map(([t, o], i) => `<div style="position:relative;height:310px"><div style="position:absolute;left:38px;top:0;width:175px;height:245px;${i % 3 === 1 ? 'transform:scaleX(-1)' : ''}">${lic(o)}</div><div class="mano" style="position:absolute;left:0;right:0;top:250px;text-align:center;font-size:30px">${t}</div></div>`).join('')}
</div>${logo()}</div>`],
['01-nadie', `<div class="p" style="background:${C.crema}">
${T(80, 80, 920, 62, `Nadie:<br><span style="color:#8f867a">Absolutamente nadie:</span><br>La otra parte a las 11:48 p.m.:`)}
${chat(80, 380, 620, '¿Me firmas esto rapidito? 🙏 es nomás un formato', '11:48 p.m.')}
${M(600, 660, 400, { izq: 'barbilla', der: 'cel', cara: 'sospecha', fx: ['pregunta'], tilt: -6 })}
${G(90, 780, 64, '¿a las 11:48?<br>¿rapidito?<br>¿nomás? 🤨', `transform:rotate(-5deg);color:${C.vino}`)}
${logo()}</div>`],
['02-no-vs-si', `<div class="p" style="background:${C.crema}">
<div class="ab" style="left:0;right:0;top:0;height:610px;background:${C.rosa}"></div>
<div class="ab" style="left:0;right:0;top:610px;height:610px;background:#DCE7D2;border-top:5px solid ${C.tinta}"></div>
${M(40, 70, 360, { izq: 'cintura', der: 'alto', cara: 'enojada', fx: ['enojo'], tilt: 6 }, 'transform:scaleX(-1)')}
${G(440, 80, 110, '❌', '')}${T(440, 240, 580, 66, `Firmar porque ${q('así lo firman todos')}`)}
${M(40, 680, 360, { izq: 'cintura', der: 'pulgar', cara: 'orgullo', fx: ['chispas'] })}
${G(440, 690, 110, '✅', '')}${T(440, 850, 580, 66, `Leer, preguntar… <span style="color:${C.vino}">y luego firmar</span> ✍️`)}
${logo()}</div>`],
['03-3am', `<div class="p" style="background:#1F2A4D">
${Array.from({ length: 26 }, (_, i) => `<div class="ab" style="left:${(i * 173) % 1040}px;top:${(i * 97) % 520 + 20}px;color:#F4E6B0;font-size:${i % 3 ? 18 : 30}px">✦</div>`).join('')}
<div class="ab" style="left:860px;top:70px;width:130px;height:130px;border-radius:50%;box-shadow:-26px 10px 0 0 #F4E6B0"></div>
${T(80, 90, 760, 80, `Yo a las 3:00 a.m. leyendo la <span class="s" style="color:${C.mostaza}">letra chiquita</span>`, `color:${C.crema}`)}
<div class="ab" style="left:300px;top:520px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,#FFE9A8 0%,rgba(255,233,168,.25) 45%,transparent 70%)"></div>
${M(380, 520, 440, { izq: 'papel', der: 'lupa', cara: 'cansada', pijama: true, saco: '#9DB7E0', fx: ['zzz'] })}
<div class="sticker" style="left:70px;top:1090px;font-size:42px;transform:rotate(-2deg)">“…y el arrendatario renuncia a…” 👁️👄👁️</div>
${logo('#c9c3d9')}</div>`],
['04-palomitas', `<div class="p" style="background:${C.mostaza}">
${T(80, 90, 920, 78, `Cuando la otra parte empieza con ${q('mi abogado dice que…')}`)}
${M(470, 470, 470, { izq: 'boca', der: 'palomitas', cara: 'tierna', tilt: 5 })}
${G(90, 660, 72, '🍿 a ver,<br>a ver…<br>sigue.', 'transform:rotate(-7deg)')}
${logo(C.tinta)}</div>`],
['05-starter-pack', `<div class="p" style="background:#fff">
${T(70, 60, 940, 86, `Starter pack: <span class="s" style="color:${C.vino}">firmé sin leer</span>`)}
<div class="ab" style="left:70px;top:210px;right:70px;height:5px;background:${C.tinta}"></div>
<div class="ab" style="left:90px;top:270px;width:240px;height:300px;background:#fff;border:4px solid ${C.tinta};transform:rotate(-5deg);box-shadow:10px 10px 0 #ddd,20px 20px 0 #ccc;padding:20px">${'<div style="height:6px;background:#ccc;margin:14px 0"></div>'.repeat(9)}</div>
${G(90, 600, 40, 'contrato de 14 hojas<br>(letra tamaño 6)')}
<div class="sticker" style="left:460px;top:290px;font-size:44px;transform:rotate(3deg)">“es el formato estándar”</div>
<div class="ab" style="left:470px;top:430px;width:250px;height:340px;background:${C.tinta};border-radius:30px;padding:14px"><div style="background:#EAF1F8;height:100%;border-radius:18px;padding:16px;font-family:Inter;font-size:26px;line-height:1.25"><div style="background:#fff;border-radius:12px;padding:10px">🔔 <b>Ex socio</b><br>oye… hay un problemita 😬</div></div></div>
${G(730, 520, 40, '← la notificación<br>3 meses después')}
<div class="ab" style="left:110px;top:790px;font-size:120px;transform:rotate(-12deg)">🖊️</div>${G(90, 950, 40, 'la pluma que te<br>prestó “la otra parte”')}
${M(650, 790, 300, { izq: 'abajo', der: 'frente', cara: 'harta' })}${G(560, 1210, 38, 'esta cara 👆', '')}
${logo()}</div>`],
['06-tipos-citatorio', `<div class="p" style="background:${C.crema}">
${T(70, 60, 940, 66, `Tipos de personas cuando les llega un <span style="color:${C.vino}">citatorio</span>:`)}
${[
  ['La que lo esconde en el cajón', { izq: 'cintura', der: 'papel', cara: 'shock', piernas: 'corre', fx: ['sudor'], tilt: -8 }, C.rosa],
  ['La que pregunta en el grupo de la familia', { izq: 'barbilla', der: 'cel', cara: 'piensa', fx: ['pregunta'] }, '#DCE7D2'],
  ['La que va sola “a ver qué pasa”', { izq: 'cintura', der: 'saluda', cara: 'orgullo', lentes: true }, '#CFE0EE'],
  ['La que pregunta antes ✨', { izq: 'carpeta', der: 'pulgar', cara: 'feliz', fx: ['chispas'] }, C.mostaza],
].map(([t, o, bg], i) => `<div class="ab" style="left:${70 + (i % 2) * 480}px;top:${250 + Math.floor(i / 2) * 480}px;width:460px;height:460px;background:${bg};border:4px solid ${C.tinta};border-radius:24px;overflow:hidden;${i === 3 ? `box-shadow:8px 8px 0 ${C.vino}` : ''}">
<div style="position:absolute;left:24px;right:24px;top:18px;font-family:Inter;font-weight:700;font-size:30px;line-height:1.2;color:${C.tinta}">${t}</div>
<div style="position:absolute;left:110px;top:120px;width:240px;height:336px">${lic(o)}</div></div>`).join('')}
${G(640, 1196, 34, 'sé la del cuadrito amarillo 👆', `color:${C.vino}`)}
${logo()}</div>`],
['07-dices-escucho', `<div class="p" style="background:${C.crema}">
${T(70, 80, 620, 70, `Lo que me dices <span class="s" style="color:#8f867a">vs.</span> lo que yo escucho`)}
${M(700, 40, 300, { izq: 'cintura', der: 'boca', cara: 'shock', tilt: 6 })}
${[['“Firmé, pero no lo leí.”', '🚨🚨🚨'], ['“Me prestó, pero fue de palabra.”', '¿guardaste los mensajes?'], ['“Mi ex dice que no me toca nada.”', 'a ver, enséñame los papeles.']].map(([a, b], i) => `<div class="ab" style="left:70px;right:70px;top:${470 + i * 250}px;display:flex;align-items:center;gap:24px">
<div style="flex:1;background:#fff;border:4px solid ${C.tinta};border-radius:20px;padding:22px 26px;font-family:Inter;font-weight:700;font-size:34px;line-height:1.25">${a}</div>
<div style="font-size:54px">➜</div>
<div style="flex:1;font-family:Gaegu;font-weight:700;font-size:46px;line-height:1.05;color:${C.vino}">${b}</div></div>`).join('')}
${logo()}</div>`],
['08-rating', `<div class="p" style="background:${C.rosa}">
${T(70, 70, 940, 70, `Calificando excusas para <span style="color:${C.vino}">no pagar la pensión</span>`)}
${[['“No estamos casados.”', '0/10'], ['“Ya le compré unos tenis.”', '2/10'], ['“Ahorita no tengo, luego te doy.”', '1/10']].map(([a, s], i) => `<div class="ab" style="left:70px;width:600px;top:${330 + i * 190}px;background:#fff;border:4px solid ${C.tinta};border-radius:20px;box-shadow:6px 6px 0 ${C.tinta};padding:22px 26px;display:flex;justify-content:space-between;align-items:center;transform:rotate(${[-1.5, 1, -0.5][i]}deg)">
<span style="font-family:Inter;font-weight:700;font-size:33px;max-width:400px;line-height:1.2">${a}</span><span style="font-family:'Bricolage Grotesque';font-weight:800;font-size:58px;color:${C.rojo}">${s}</span></div>`).join('')}
${M(660, 400, 380, { izq: 'cintura', der: 'megafono', cara: 'ceja' }, 'transform:scaleX(-1) rotate(-3deg)')}
${card(1000, 'La pensión es de tus hijas e hijos. Si cambió tu situación, el monto <b>se ajusta por la vía legal</b>: no se deja de pagar “porque sí”.')}
${logo(C.vino)}</div>`],
['09-ine', `<div class="p" style="background:#DCE7D2">
${T(80, 90, 920, 80, `Yo cuando me piden mi INE ${q('nomás para tenerla')}`)}
${M(80, 430, 440, { izq: 'carpeta', der: 'carpeta', cara: 'sospecha', tilt: -6 })}
${G(560, 560, 66, 'ni mi INE,<br>ni mi firma,<br>ni mi CURP 🙅', `transform:rotate(5deg);color:${C.vino}`)}
${card(1030, 'Antes de dar una copia, pregunta <b>para qué es</b> y escríbele encima el uso: “solo para…”, con fecha.')}
${logo()}</div>`],
['10-yo-tambien-yo', `<div class="p" style="background:${C.crema}">
<div class="ab" style="left:540px;top:0;width:540px;bottom:140px;background:${C.anil}"></div><div class="ab" style="left:0;right:0;bottom:0;height:140px;background:${C.crema};border-top:5px solid ${C.tinta}"></div>
${T(50, 90, 460, 66, `Yo: ${q('no pasa nada, es mi familia')}`)}
${T(580, 90, 460, 52, `También yo, 3 años después: ${q('¿cómo que la casa no está a mi nombre?', C.mostaza)}`, `color:${C.crema}`)}
${M(50, 500, 440, { izq: 'cintura', der: 'saluda', cara: 'feliz' })}
${M(590, 500, 440, { izq: 'mejilla', der: 'mejilla', cara: 'llora' })}
${logo('#8f867a')}</div>`],
['11-asoma', `<div class="p" style="background:${C.mostaza}">
${T(80, 90, 700, 78, `Yo asomándome cuando dicen ${q('lo de palabra no cuenta')}`)}
${M(640, 480, 560, { izq: 'abajo', der: 'barbilla', cara: 'sospecha' }, 'transform:rotate(-24deg)')}
${G(100, 620, 80, '👀<br>¿perdón?', 'transform:rotate(-6deg)')}
${card(1020, 'Un acuerdo de palabra <b>muchas veces sí obliga</b>. Lo difícil es probarlo: guarda mensajes y transferencias.')}
${logo(C.tinta)}</div>`],
['12-paz-mental', `<div class="p" style="background:#FBFAF6">${confeti()}
${T(80, 100, 920, 90, `POV: por fin preguntaste <span style="color:${C.vino}">antes</span> de firmar`, 'text-align:center')}
${M(300, 470, 480, { izq: 'corazon', der: 'corazon', cara: 'enamora', fx: ['corazones'], salto: true })}
${G(0, 1170, 56, 'paz mental desbloqueada 🔓✨', 'left:0;right:0;text-align:center')}
${logo()}</div>`],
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
