// v18 — Más memes de la monita en la misma línea de v17 (humor + dato + ternura, formatos variados)
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, gotas, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const OUT = '/home/user/alegato/marca/instagram/v18/';
const AZUL = '#7FB4FF', VERDE = '#7CDBA8', LILA = '#C9A2FF', CORAL = '#FF8A65', AMAR = '#FFD23F';
const caja = (x, y, w, h, bg, inner, r = 0, z = 2) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border:5px solid ${T};border-radius:24px;box-shadow:7px 7px 0 ${T};overflow:hidden;transform:rotate(${r}deg);z-index:${z}">${inner}</div>`;
const mini = (x, y, w, o, r = 0) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:3;transform:rotate(${r}deg)">${lic(o)}</div>`;
const bandera = (c) => `<svg width="46" height="58" viewBox="0 0 70 90" style="vertical-align:middle"><g filter="url(#lapiz)"><path d="M10 6 V86" stroke="${T}" stroke-width="6" stroke-linecap="round"/><path d="M12 8 H62 L50 26 L62 44 H12 Z" fill="${c}" stroke="${T}" stroke-width="4" stroke-linejoin="round"/></g></svg>`;

const PIEZAS = {
// 1 ─ Tipos de personas cuando les llega una demanda
'01-tipos-demanda': () => { const t = (x, y, bg, txt, o, extra = '') => caja(x, y, 470, 380, bg, `<div class="ab g" style="left:18px;right:18px;top:14px;font-size:38px;color:${T};z-index:5">${txt}</div>${extra}${mini(140, 95, 200, o)}`);
  return `<div class="p" style="background:${CORAL}">${tags('MEME LEGAL', 'CIVIL · FAMILIAR')}
  ${titulo(`Tipos de personas <span class="is" style="color:#fff">cuando les llega una demanda:</span>`, 120, 58)}
  ${t(52, 300, '#fff', 'la que la esconde en el cajón 🙈', { cara: 'shock', izq: 'carpeta', der: 'boca' })}
  ${t(556, 300, AMAR, 'la que le pregunta a la tía 🗣️', { cara: 'preocupa', izq: 'abajo', der: 'cel', fx: ['pregunta'] })}
  ${t(52, 700, LILA, 'la que googlea a las 2 a.m. 💻', { cara: 'cansada', izq: 'mejilla', der: 'cel', pijama: true, saco: '#FF8FB8' })}
  ${t(556, 700, VERDE, 'la que le pregunta a una abogada ✨', { cara: 'orgullo', izq: 'cintura', der: 'pulgar', fx: ['chispas'] }, confeti(10, 80, 450, 280, 14))}
  ${dato('Una demanda tiene <b>plazos para contestarse</b>. Guardarla en el cajón no la desaparece: léela y busca orientación pronto.', 104)}
  ${cta('¿cuál eres? 👀', 1080, '#fff', 60)}${fin()}</div>`; },

// 2 ─ Red flags vs green flags al rentar
'02-flags-renta': () => { const lista = (items, c) => items.map(i => `<div style="display:flex;align-items:center;gap:12px;margin:4px 0">${bandera(c)}<span class="g" style="font-size:36px;color:${T}">${i}</span></div>`).join('');
  return `<div class="p" style="background:${AZUL}">${tags('MEME LEGAL', 'CIVIL')}
  ${titulo(`Rentar una casa: <span class="is" style="color:${VINO}">red flags vs. green flags</span>`, 120, 60)}
  ${caja(52, 290, 976, 340, '#FFE3E0', `<div class="ab br" style="left:24px;top:16px;font-size:36px;color:#D6283A">🚩 RED FLAGS</div><div class="ab" style="left:24px;top:64px;width:640px">${lista(['“¿contrato? no hace falta”', 'pagas en efectivo y sin recibo', 'te piden depósito “de palabra”'], '#FF4D4D')}</div>${mini(740, 40, 200, { cara: 'sospecha', izq: 'cruzado', der: 'cruzado' })}`)}
  ${caja(52, 655, 976, 340, '#E2F8EA', `<div class="ab br" style="left:24px;top:16px;font-size:36px;color:#1E8A4C">💚 GREEN FLAGS</div><div class="ab" style="left:24px;top:64px;width:640px">${lista(['contrato con fechas y monto', 'un recibo por cada pago', 'fotos del lugar al entrar 📸'], '#33C26B')}</div>${mini(740, 40, 200, { cara: 'enamora', izq: 'corazon', der: 'corazon', fx: ['corazones'] })}`)}
  ${dato('Antes de entregar dinero: <b>contrato por escrito, recibo de cada pago y fotos del lugar</b> el día que entras. Te protege a ti y al dueño.', 104)}
  ${fin()}</div>`; },

// 3 ─ Bingo de excusas para no pasar pensión
'03-bingo-pension': () => { const c = ['“no tengo trabajo”', '“ya tengo otra familia”', '“le compro tenis cuando quiero”', '“se lo gasta en ella”', '🙅‍♀️<br>NINGUNA<br>VALE', '“nunca nos casamos”', '“el mes que entra”', '“te deposito el viernes”', '“no estoy seguro de que sea mío” 🙄'];
  const cols = [AMAR, '#fff', ROSA, '#fff', VINO, VERDE, LILA, '#fff', AZUL];
  return `<div class="p" style="background:${ROSA}">${tags('BINGO', 'FAMILIAR')}
  ${titulo(`Bingo de excusas <span class="is" style="color:${VINO}">para no pasar la pensión:</span>`, 120, 58)}
  <div class="ab" style="left:52px;top:290px;width:700px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;z-index:3">${c.map((t, i) => `<div class="g" style="height:200px;background:${cols[i]};border:5px solid ${T};border-radius:18px;box-shadow:5px 5px 0 ${T};display:flex;align-items:center;justify-content:center;text-align:center;padding:10px;font-size:${i === 4 ? 36 : 32}px;color:${i === 4 ? '#fff' : T};position:relative">${t}${[0, 3, 6, 8].includes(i) ? `<div style="position:absolute;inset:18px;border:7px solid #D6283A;border-radius:50%;opacity:.75;transform:rotate(${i * 9}deg)"></div>` : ''}</div>`).join('')}</div>
  ${MON(740, 470, 320, { cara: 'ceja', izq: 'cintura', der: 'megafono' })}
  <div class="ab g" style="left:770px;top:330px;width:280px;font-size:42px;color:${T};z-index:5;transform:rotate(4deg)">¡BINGO!…<br>pero no 🙃</div>
  ${dato('<b>Ninguna de estas excusas quita la obligación</b> de dar pensión a los hijos. Si no se cumple, se puede pedir ante un juez.', 104)}
  ${fin()}</div>`; },

// 4 ─ Mito vs realidad: custodia
'04-mito-custodia': () => `<div class="p" style="background:${AMAR}">${tags('MITO VS. REALIDAD', 'FAMILIAR')}
  ${titulo(`“Los hijos <span class="is" style="color:${VINO}">siempre</span> se quedan con la mamá.”`, 130, 66)}
  ${MON(80, 420, 400, { cara: 'ceja', izq: 'cintura', der: 'lupa' })}
  ${boom(760, 520, 190, '#FF4D4D', 'MITO', 80, -12)}
  <div class="ab g" style="left:540px;top:740px;width:480px;font-size:46px;color:${T};z-index:5;transform:rotate(-3deg)">no hay regla<br>automática, amiga 💅</div>
  ${D('estrella', 460, 420, 1.2, '#fff')}${D('chispa', 980, 820, 1, '#fff')}${D('corazon', 60, 380, 1, ROSA)}
  ${dato('En la custodia <b>no hay una regla automática</b> para mamá ni para papá: el juez decide pensando en el <b>interés superior de niñas y niños</b>.', 104, '✔ la realidad:')}
  ${cta('mándaselo a quien lo necesite 💛', 300, '#fff', 60)}${fin()}</div>`,

// 5 ─ Línea del tiempo del "después lo arreglamos"
'05-despues-lo-arreglamos': () => { const paso = (x, y, cuando, txt, o, bg, r) => `${caja(x, y, 300, 470, bg, `<div class="ab br" style="left:0;right:0;top:14px;text-align:center;font-size:30px;color:${T}">${cuando}</div><div class="ab g" style="left:12px;right:12px;top:58px;text-align:center;font-size:34px;color:${T};z-index:5">${txt}</div>${mini(55, 170, 190, o)}`, r)}`;
  return `<div class="p" style="background:${VERDE}">${tags('MEME LEGAL', 'CIVIL')}
  ${titulo(`Cuando te dicen <span class="is" style="color:${VINO}">“después lo arreglamos”:</span>`, 120, 62)}
  <svg class="ab" style="left:60px;top:300px;z-index:1" width="960" height="60"><g filter="url(#lapiz)"><path d="M10 30 H930" stroke="${T}" stroke-width="7" stroke-dasharray="20 14"/><path d="M910 10 L945 30 L910 50" fill="none" stroke="${T}" stroke-width="7" stroke-linecap="round"/></g></svg>
  ${paso(52, 380, 'DÍA 1', '“sí, ahorita lo vemos” 😊', { cara: 'sonrie', izq: 'abajo', der: 'pulgar' }, '#fff', -2)}
  ${paso(390, 380, 'MES 6', '“ya merito, ya merito” 😅', { cara: 'preocupa', izq: 'mejilla', der: 'cel', fx: ['sudor'] }, AM, 1.5)}
  ${paso(728, 380, 'AÑO 3', '“¿plazo? ¿cuál plazo?” 😱', { cara: 'grito', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }, CORAL, -1.5)}
  ${dato('Muchos derechos <b>tienen un plazo para reclamarse</b>. Si dejas pasar demasiado tiempo, puedes perderlos. El “después” también se pone por escrito.', 104)}
  ${fin()}</div>`; },

// 6 ─ Postal tierna: cerrar un ciclo
'06-postal-ciclo': () => `<div class="p" style="background:${LILA}">${Array.from({ length: 16 }, (_, i) => D(['corazon', 'flor', 'estrella', 'chispa'][i % 4], (i * 151) % 1000 + 20, 280 + (i * 113) % 700, .8 + (i % 3) * .2, ['#fff', ROSA, AM][i % 3], i * 21)).join('')}
  ${tags('PARA TI', 'TERNURITA')}
  <div class="ab" style="left:70px;top:150px;width:940px;height:820px;background:#FFFDF6;border:5px solid ${T};border-radius:20px;box-shadow:10px 10px 0 ${T};transform:rotate(-1.5deg);z-index:2;background-image:repeating-linear-gradient(transparent 0 58px,#E7DCCB 58px 61px)">
    <div class="ab" style="right:30px;top:24px;width:120px;height:140px;border:4px dashed ${VINO};border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:64px">💌</div>
    <div class="ab g" style="left:46px;top:40px;width:640px;font-size:52px;color:${VINO}">Para ti, que hoy<br>cerraste un ciclo:</div>
    <div class="ab g" style="left:46px;top:220px;width:560px;font-size:56px;line-height:1.12;color:${T}">hoy no perdiste.<br>hoy elegiste<br>tu paz. 🤍<br><span style="font-size:42px">lo que sigue lo vamos<br>viendo paso a paso.</span></div>
    <div class="ab g" style="left:46px;bottom:40px;font-size:40px;color:${VINO}">— la monita</div>
    ${mini(600, 330, 300, { cara: 'tierna', izq: 'corazon', der: 'corazon', fx: ['corazones'] })}</div>
  ${dato('Después de un divorcio o una separación: <b>guarda tu sentencia o convenio</b>, revisa lo que quedó acordado y date permiso de sentir.', 104, '🌷 un consejo de la monita:')}
  ${fin()}</div>`,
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
