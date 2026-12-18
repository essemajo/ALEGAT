const { chromium } = require('playwright');
const { M, LET, marca2, burbuja, nube, sombra, sofa, P1, P2, P3, TIA, doo, lluvia, paraguas, logo, defs, css, grano, lic, C, L } = require('./comun12.cjs');
const out = '/home/user/alegato/marca/instagram/v12/';
const G = (x, y, size, html, extra = '') => `<div class="g ab" style="left:${x}px;top:${y}px;font-size:${size}px;line-height:1.02;${extra}">${html}</div>`;
const cuaderno = (bg = '#FFFDF6') => `<div class="ab" style="inset:0;background:${bg};background-image:repeating-linear-gradient(transparent 0 61px,#cfe0f2 61px 64px)"></div><div class="ab" style="left:110px;top:0;bottom:0;width:4px;background:#F29C9C"></div>${[200, 640, 1080].map(y => `<div class="ab" style="left:34px;top:${y}px;width:40px;height:40px;border-radius:50%;background:#e8e2d6;box-shadow:inset 2px 2px 4px rgba(0,0,0,.15)"></div>`).join('')}`;
const cinta = (x, y, r, c = 'rgba(242,182,50,.75)') => `<div class="ab" style="left:${x}px;top:${y}px;width:170px;height:46px;background:${c};transform:rotate(${r}deg)"></div>`;
const objeto = {
  carpeta: `<rect x="10" y="30" width="140" height="100" rx="8" fill="${C.mostaza}" ${L} stroke-width="5"/><path d="M10 30 h44 l10 -12 h30 l6 12" fill="${C.mostaza}" ${L} stroke-width="5"/><text x="80" y="92" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="22">COPIAS</text>`,
  recibo: `<path d="M40 10 h80 v130 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 z" fill="#fff" ${L} stroke-width="5"/><path d="M54 36 h52 M54 58 h52 M54 80 h34" stroke="#bbb" stroke-width="6" stroke-linecap="round"/><text x="80" y="118" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="26" fill="${C.verde}">$ PAGADO</text>`,
  cel: `<rect x="44" y="6" width="72" height="136" rx="14" fill="${C.tinta}"/><rect x="52" y="20" width="56" height="106" rx="4" fill="#DCF8C6"/><path d="M60 40 h30 M60 60 h40 M60 80 h24" stroke="#7fa36b" stroke-width="6" stroke-linecap="round"/><text x="80" y="118" text-anchor="middle" font-size="22">☁️</text>`,
  pluma: `<g transform="rotate(35 80 75)"><rect x="70" y="0" width="22" height="120" rx="8" fill="${C.anil}" ${L} stroke-width="5"/><path d="M70 120 L81 148 L92 120 Z" fill="#f4e6b0" ${L} stroke-width="4"/></g>`,
  tel: `<rect x="20" y="30" width="120" height="96" rx="16" fill="#F59AC8" ${L} stroke-width="5"/><text x="80" y="92" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="34">☎ mi</text><text x="80" y="118" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="22">abogada</text>`,
};
const obj = (t, x, y, w, label, r = 0) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;text-align:center;transform:rotate(${r}deg)"><svg width="${w}" height="${w * 0.95}" viewBox="0 0 160 152"><g filter="url(#lapiz)">${objeto[t]}</g></svg><div class="g" style="font-size:34px;line-height:1">${label}</div></div>`;
const story = (bg, inner, lc = '#8f867a') => `<div class="p" style="height:1920px;background:${bg}">${inner}${logo(lc, 70)}${grano.replace('height="1350"', 'height="1920"')}</div>`;
const piezas = [
['01-paraguas', `<div class="p" style="background:#3B5BDB">${lluvia(70, '#BFD0FF')}
${LET(90, 82, `NO TE PUEDO QUITAR<br>LA LLUVIA,`, '#FFF8EC')}${LET(300, 82, `PERO SÍ ${marca2('PRESTARTE EL PARAGUAS.', '#FFD23F', C.tinta)}`, '#FFF8EC')}
<div class="ab" style="left:300px;top:640px;width:460px;height:540px;background:#3B5BDB"></div>
${paraguas(272, 470, 520, C.vino)}
${sombra(250, 1180, 600)}
${M(280, 650, 360, { ...P3, izq: 'abajo', der: 'papel', cara: 'llora' })}
${M(470, 640, 360, { izq: 'arriba', der: 'abajo', cara: 'tierna' })}
${doo('corazon', 860, 560, 1.4, '#F59AC8', 12)}${doo('chispa', 160, 560, 1, '#FFD23F', -10)}
${G(780, 960, 42, 'eso es<br>amparar ♡', 'color:#FFF8EC;transform:rotate(6deg)')}
${logo('#dfe6ff', 26)}${grano}</div>`],
['02-cerebro-3am', `<div class="p" style="background:#1F2A5C">
${Array.from({ length: 16 }, (_, i) => doo(i % 2 ? 'chispa' : 'estrella', (i * 211) % 1000, 40 + (i * 97) % 260, 0.5, '#F4E6B0', i * 20)).join('')}
${LET(80, 74, `MI CEREBRO A LAS 3 A.M.:`, '#FFF8EC')}
<svg class="ab" style="left:200px;top:200px" width="760" height="560" viewBox="0 0 760 560"><g filter="url(#lapiz)"><path d="M120 420 Q20 420 30 330 Q10 230 110 210 Q110 90 250 100 Q320 20 430 70 Q560 30 610 140 Q730 150 720 270 Q760 380 640 410 Q620 500 500 470 Q420 540 320 480 Q220 520 120 420 Z" fill="#FFF8EC" ${L} stroke-width="5"/><circle cx="120" cy="490" r="20" fill="#FFF8EC" ${L}/><circle cx="80" cy="535" r="12" fill="#FFF8EC" ${L}/></g></svg>
${G(300, 300, 48, '“¿y si ese papelito<br>que firmé en 2019…?”', `color:${C.vino};transform:rotate(-3deg)`)}
${doo('ojo', 330, 450, 1.3, C.tinta)}${doo('pregunta', 470, 440, 1.2, C.anil)}${doo('exclama', 580, 430, 1.2, C.rojo, 0, C.rojo)}${doo('espiral', 740, 470, 1.1, C.tinta)}${doo('garabato', 300, 560, 1.6, C.tinta)}${doo('rayos', 560, 560, 1.1, C.mostaza)}
${M(120, 760, 320, { ...P2, izq: 'mejilla', der: 'mejilla', cara: 'shock', piernas: 'sentada', pijama: true, saco: '#9C8BD0' })}
<div class="ab" style="left:60px;top:1110px;width:520px;height:120px;background:#9C8BD0;border:4px solid ${C.tinta};border-radius:30px"></div>
${M(640, 770, 300, { izq: 'cintura', der: 'saluda', cara: 'guino', pijama: true, saco: '#F59AC8' })}
${burbuja(560, 640, 440, 'pregúntamelo en la mañana ☀️', 38, 'abajo-der')}
${logo('#c9d6ff', 22)}${grano}</div>`],
['03-kit', `<div class="p" style="background:#FFE3CF">
${LET(70, 78, `KIT DE ${marca2('SUPERVIVENCIA LEGAL', C.vino, '#FFE3CF')}`, C.tinta)}
<svg class="ab" style="left:300px;top:640px" width="480" height="500" viewBox="0 0 240 250"><g filter="url(#lapiz)" ${L} stroke-width="4"><path d="M70 60 Q70 10 120 10 Q170 10 170 60" fill="none" stroke-width="10"/><path d="M20 70 Q120 50 220 70 L210 230 Q120 246 30 230 Z" fill="#5BA88C"/><path d="M20 70 Q120 100 220 70" fill="#4a9179"/><rect x="95" y="140" width="50" height="30" rx="6" fill="#F2B632"/></g></svg>
${obj('carpeta', 60, 220, 230, 'copias de<br>todo', -6)}${obj('recibo', 400, 200, 210, 'recibos<br>guardados', 4)}${obj('cel', 760, 220, 220, 'capturas<br>respaldadas', -4)}
${obj('pluma', 60, 690, 210, 'tu propia<br>pluma 😌', 5)}${obj('tel', 790, 700, 230, 'el número<br>de tu abogada', -5)}
${doo('flecha', 270, 520, 1.6, C.vino, 40)}${doo('flecha', 660, 520, 1.6, C.vino, 120)}${doo('flecha', 250, 900, 1.6, C.vino, -20)}${doo('flecha', 740, 920, 1.6, C.vino, 190)}
${M(450, 470, 180, { izq: 'arriba', der: 'arriba', cara: 'feliz', salto: true, fx: ['chispas'] })}
${G(80, 1150, 44, '📌 guárdalo para cuando lo necesites', `left:0;right:0;text-align:center;color:${C.vino}`)}
${logo('#b89a8c', 26)}${grano}</div>`],
['04-carta', `<div class="p">${cuaderno()}
${cinta(80, 120, -8)}${cinta(830, 1110, 6, 'rgba(245,154,200,.7)')}
${G(160, 190, 62, 'Querida/o yo del pasado:', `color:${C.vino}`)}
${G(160, 320, 52, 'no firmes ese “papelito”<br>nomás porque te dijeron<br>que “es un trámite”.<br><br>pregunta. lee. guarda<br>tu copia.<br><br>te lo voy a agradecer<br>muchísimo.', `color:${C.anil};line-height:1.17`)}
${G(500, 1020, 52, '— tu yo del futuro ✨', `color:${C.vino}`)}
${doo('corazon', 900, 250, 1.3, C.rojo, 10)}${doo('estrella', 820, 420, 1, C.mostaza, -8)}${doo('espiral', 930, 560, 1, C.anil)}${doo('flor', 870, 690, 1.2, '#F59AC8', 0)}
${M(800, 800, 200, { izq: 'cintura', der: 'pluma', cara: 'guino' })}
${logo('#9a9a9a', 26)}${grano}</div>`],
['05-mapa', `<div class="p" style="background:#FFF6EA">
${LET(60, 74, `EL MAPA DEL ${marca2('CAOS LEGAL', C.rojo, '#FFF6EA')}`, C.tinta)}
<svg class="ab" style="left:0;top:180px" width="1080" height="1020"><g filter="url(#lapiz)" fill="none" stroke-linecap="round"><path d="M160 120 C420 60 520 260 300 330 C80 400 160 560 420 520 C700 480 860 640 640 720 C420 800 520 920 900 880" stroke="#c9b9a0" stroke-width="16" stroke-dasharray="2 30"/><path d="M190 150 C500 400 640 600 880 860" stroke="${C.verde}" stroke-width="12"/></g></svg>
<div class="ab let" style="left:60px;top:220px;background:#fff;border:4px solid ${C.tinta};border-radius:16px;padding:8px 16px;font-size:36px;transform:rotate(-4deg)">📩 me llegó un papel</div>
${G(460, 410, 34, '🌀 “le pregunto a mi tío”', 'transform:rotate(4deg)')}
${G(70, 640, 34, '😵 Google a las 2 a.m.', 'transform:rotate(-5deg)')}
${G(560, 770, 34, '🙈 lo ignoro 3 meses', 'transform:rotate(3deg)')}
${G(560, 300, 34, '🫠 “mi compa dice…”', `transform:rotate(-3deg)`)}
${G(330, 760, 40, 'atajo:<br>preguntar a<br>una abogada →', `color:${C.verde};transform:rotate(-30deg)`)}
<div class="ab let" style="left:780px;top:1000px;background:#9ED3B7;border:4px solid ${C.tinta};border-radius:16px;padding:8px 18px;font-size:44px;transform:rotate(3deg)">🕊️ PAZ</div>
${M(150, 890, 190, { ...P2, izq: 'cintura', der: 'senala', cara: 'piensa', fx: ['pregunta'] })}
${doo('estrella', 960, 940, 0.9, C.mostaza)}${doo('chispa', 740, 950, 0.8, C.mostaza)}
${logo('#b89a8c', 26)}${grano}</div>`],
['06-paz', `<div class="p" style="background:#DCEBD2">
${LET(80, 78, `COSAS QUE ME ${marca2('DAN PAZ:', '#165C47', '#DCEBD2')}`, '#165C47')}
${[['un contrato leído', 'estrella', '#F2B632'], ['un recibo guardado', 'corazon', '#F59AC8'], ['un “sí” por escrito', 'chispa', '#6E8CF0'], ['una duda resuelta a tiempo', 'flor', '#E86F51']].map(([t, d, c], i) => `<div class="ab" style="left:${[80, 140, 80, 140][i]}px;top:${260 + i * 170}px;display:flex;align-items:center;gap:20px;transform:rotate(${[-2, 2, -1, 1.5][i]}deg)"><div style="position:relative;width:96px;height:96px">${doo(d, 0, 0, 1.6, c, 0, c)}</div><span class="g" style="font-size:58px;color:#165C47;background:#FFF8EC;border:4px solid ${C.tinta};border-radius:18px;padding:4px 22px">${t}</span></div>`).join('')}
${sombra(560, 1190, 400)}
${M(600, 900, 260, { izq: 'abajo', der: 'cafe', cara: 'sorbe', piernas: 'sentada' })}
${G(150, 1000, 46, '…y un cafecito ☕', 'color:#165C47;transform:rotate(-4deg)')}
${doo('garabato', 860, 880, 1.4, '#165C47', -10)}${doo('nube', 880, 160, 1.6, '#fff', 0, '#fff')}
${logo('#5c7f6a', 26)}${grano}</div>`],
['h1-historia-encuesta', story('#F59AC8', `
<div class="g ab" style="left:0;right:0;top:140px;text-align:center;font-size:52px">¿verdadero o falso? 🤔</div>
${LET(260, 96, `“SI NO ESTAMOS CASADOS,<br>${marca2('NO HAY PENSIÓN.', C.vino, '#FFE6F1')}”`, C.tinta)}
<div class="ab" style="left:140px;right:140px;top:640px;height:300px;border:6px dashed rgba(42,36,32,.45);border-radius:40px;display:flex;align-items:center;justify-content:center"><span class="g" style="font-size:44px;opacity:.6;text-align:center">pon aquí el sticker<br>de encuesta 🗳️</span></div>
${M(340, 1030, 400, { izq: 'barbilla', der: 'cintura', cara: 'piensa', fx: ['pregunta'] })}
${doo('chispa', 120, 1100, 1.4, '#FFD23F', 0)}${doo('corazon', 860, 1180, 1.3, C.vino)}${doo('espiral', 120, 1500, 1.2, C.tinta)}
<div class="g ab" style="left:0;right:0;top:1680px;text-align:center;font-size:44px">la respuesta en la siguiente historia 👉</div>`)],
['h2-historia-respuesta', story('#FFF6EA', `
<div class="ab" style="left:250px;top:200px;border:10px solid ${C.rojo};color:${C.rojo};border-radius:24px;padding:10px 40px;font-family:'Patrick Hand SC';font-size:170px;transform:rotate(-8deg)">FALSO</div>
${LET(560, 70, `LA PENSIÓN ES DE TUS<br>HIJAS E HIJOS.`, C.tinta)}${LET(740, 70, `${marca2('SE DEBE ESTÉN CASADOS O NO.', '#5BA88C', '#FFF6EA')}`, C.tinta)}
${M(300, 950, 480, { izq: 'cintura', der: 'pulgar', cara: 'guino', fx: ['chispas'] })}
${doo('corazon', 140, 1000, 1.5, '#F59AC8')}${doo('estrella', 860, 980, 1.3, C.mostaza)}
<div class="g ab" style="left:80px;right:80px;top:1660px;text-align:center;font-size:44px;color:${C.vino}">¿tienes dudas? mándame mensaje 💌</div>`)],
['h3-historia-preguntame', story('#165C47', `
${LET(200, 96, `PREGÚNTAME<br>LO QUE QUIERAS`, '#F7E7C6')}${LET(440, 64, `${marca2('(SIN JUICIOS)', '#F59AC8', C.tinta)}`, '#F7E7C6')}
<div class="ab" style="left:140px;right:140px;top:640px;height:340px;border:6px dashed rgba(247,231,198,.6);border-radius:40px;display:flex;align-items:center;justify-content:center"><span class="g" style="font-size:44px;color:#F7E7C6;opacity:.8;text-align:center">pon aquí el sticker<br>de preguntas 💬</span></div>
${M(330, 1080, 420, { izq: 'cintura', der: 'saluda', cara: 'feliz', fx: ['corazones'] })}
${doo('chispa', 130, 1140, 1.3, '#FFD23F')}${doo('flor', 850, 1200, 1.4, '#F59AC8', 0, '#F59AC8')}${doo('garabato', 120, 1560, 1.6, '#F7E7C6')}
<div class="g ab" style="left:0;right:0;top:1720px;text-align:center;font-size:40px;color:#9cc5b4">penal · civil · familiar</div>`)],
];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const solo = process.argv[2];
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  for (const [n, h] of piezas) {
    if (solo && !n.startsWith(solo)) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${h}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
    await p.locator('.p').first().screenshot({ path: out + n + '.png' });
  }
  await b.close();
})();
