// v22 — Memes de la monita: todo FAMILIAR. Cada uno con su lámina 2 de $199.
// Colores siguiendo el ciclo del feed (después del #18 amarillo): lila, azul, coral, verde, rosa, amarillo.
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const { oferta, PER, nube, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const OUT = '/home/user/alegato/marca/instagram/v22/';
const papa = { peinado: 'corto', pelo: '#2A1F1A', piel: '#C9906A', ropa: 'camisa', saco: '#4F7FC9', barba: '#3A2C24', rubor: .3 };
const P = (o, x, y, w, c = {}, r = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic({ ...o, ...c })}</div>`;
const tache = (t) => `<span style="text-decoration:line-through;text-decoration-color:#FF3B3B;text-decoration-thickness:5px">${t}</span>`;

const PIEZAS = {
'01-divorcio-sin-permiso': {
  a: () => `<div class="p" style="background:${LILA}">${tags('MEME LEGAL', 'FAMILIAR')}
    ${titulo(`Cuando tu ex dice que <span class="is" style="color:#fff">“nunca te va a dar el divorcio”:</span>`, 120, 58)}
    ${caja(56, 330, 470, 560, '#fff', `${P(papa, 120, 150, 230, { cara: 'enojada', izq: 'cruzado', der: 'cruzado', fx: ['enojo'] })}`, -1.5)}
    ${caja(556, 330, 470, 560, AM, `${PER('monita', 110, 150, 250, { cara: 'risa', izq: 'palomitas', der: 'palomitas' })}`, 1.5)}
    ${nube(70, 300, 420, '“sin mi firma no te vas a ningún lado” 😤', 'izq', '#fff', 34, -3)}
    ${nube(570, 300, 430, 'ajá… 🍿 sigue hablando', 'der', '#fff', 36, 3)}
    ${boom(540, 650, 64, ROSA, 'JA', 38, -6)}
    ${dato('En México, la Suprema Corte reconoció el <b>divorcio sin expresión de causa</b>: <b>no necesitas que tu ex esté de acuerdo</b> ni probar culpas. Lo que sí se acuerda (o decide el juez) es lo de los hijos, la pensión y los bienes.', 104)}
    ${fin()}</div>`,
  b: () => oferta(LILA, `Tu libertad no necesita <span class="is" style="color:#fff">permiso de nadie.</span>`, 'vale') },

'02-mitos-pension': {
  a: () => { const mito = (y, mal, bien, bg) => caja(56, y, 700, 190, bg, `<div class="ab g" style="left:24px;top:14px;right:20px;font-size:36px;color:${T}">${tache(mal)}</div><div class="ab g" style="left:24px;top:86px;right:20px;font-size:35px;line-height:1.15;color:${T}">✔ ${bien}</div>`);
    return `<div class="p" style="background:${AZUL}">${tags('MITOS', 'PENSIÓN')}
    ${titulo(`Mitos que tu ex cree <span class="is" style="color:#fff">sobre la pensión:</span>`, 120, 62)}
    ${mito(300, '“si no me dejan verlo, no pago”', 'pensión y convivencia son cosas distintas: una no se cambia por la otra', '#fff')}
    ${mito(515, '“gano poquito, no me toca dar”', 'se fija según lo que gana quien paga y lo que necesitan los hijos', AM)}
    ${mito(730, '“a los 18 se acaba y ya”', 'puede seguir si tu hijo sigue estudiando, según tu estado y tu caso', '#FFE3EE')}
    ${PER('monita', 770, 420, 270, { cara: 'ceja', izq: 'cintura', der: 'senala', fx: ['chispas'] })}
    ${dato('La pensión alimenticia es un <b>derecho de tus hijos</b>: comida, escuela, salud, ropa y casa. <b>No se puede renunciar a ella</b> en nombre de los niños.', 104)}
    ${cta('etiqueta a quien necesita leerlo 👀', 330, AM, 60)}
    ${fin()}</div>`; },
  b: () => oferta(AZUL, `Sus derechos no son <span class="is" style="color:#fff">un favor.</span>`, 'mama', { cara: 'sonrie' }) },

'03-no-es-amor-si': {
  a: () => { const it = (y, t) => `<div class="ab g" style="left:80px;top:${y}px;width:560px;font-size:38px;color:${T};z-index:5;display:flex;gap:14px"><span style="flex:none">🚩</span><span>${t}</span></div>`;
    return `<div class="p" style="background:${CORAL}">${tags('ACOMPAÑAMIENTO', 'FAMILIAR')}
    ${titulo(`No es amor si… <span class="is" style="color:#fff">(léelo con calma)</span>`, 120, 66)}
    ${caja(56, 280, 620, 620, '#FFF6F0', '', -1)}
    ${it(310, 'revisa tu celular y te pide tus contraseñas')}
    ${it(420, 'te quita o controla el dinero “por tu bien”')}
    ${it(530, 'no te deja ver a tu familia ni a tus amigas')}
    ${it(640, 'te humilla, aunque sea “de broma”')}
    ${it(750, 'te da miedo cómo va a reaccionar')}
    ${PER('vale', 690, 470, 210, { cara: 'tierna', izq: 'abajo', der: 'mejilla' })}
    ${PER('monita', 820, 430, 240, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] })}
    ${nube(700, 290, 340, 'no es tu culpa. hay salida.', 'der', '#fff', 36, 3)}
    ${dato('La violencia no es solo golpes: también es <b>psicológica, económica y patrimonial</b>, y la ley la reconoce (Ley General de Acceso de las Mujeres a una Vida Libre de Violencia, art. 6). <b>Si estás en peligro, llama al 911.</b>', 104, '🤍 lo que sí debes saber:')}
    ${fin()}</div>`; },
  b: () => oferta(CORAL, `Pedir ayuda es valiente. <span class="is" style="color:#fff">Aquí te escuchamos.</span>`, 'vale') },

'04-los-abuelos-tambien': {
  a: () => `<div class="p" style="background:${VERDE}">${tags('TERNURITA', 'FAMILIAR')}
    ${titulo(`La abuela que lleva meses <span class="is" style="color:${VINO}">sin ver a sus nietos:</span>`, 120, 62)}
    <svg class="ab" style="left:330px;top:640px;z-index:4" width="200" height="170" viewBox="0 0 200 170"><g filter="url(#lapiz)" stroke="${T}" stroke-width="5"><rect x="20" y="70" width="160" height="90" rx="10" fill="#F6C6D6"/><rect x="20" y="70" width="160" height="26" fill="#fff"/>${[60,100,140].map(x => `<rect x="${x - 5}" y="30" width="10" height="40" fill="${AM}"/><path d="M${x} 10 q8 10 0 18 q-8 -8 0 -18z" fill="#FF8A3D"/>`).join('')}</g></svg>
    ${PER('abuela', 70, 420, 330, { cara: 'llora', izq: 'mejilla', der: 'cel' })}
    ${nube(60, 300, 470, '“les hice su pastel favorito… otra vez” 🥲', 'izq', '#fff', 36, -2)}
    ${PER('monita', 640, 440, 340, { cara: 'tierna', izq: 'cintura', der: 'pulgar', fx: ['corazones'] })}
    ${nube(590, 300, 440, 'abue, que no se quede así. preguntemos 💚', 'der', AM, 36, 3)}
    ${dato('En muchos estados la ley reconoce el derecho de niñas y niños a <b>convivir con sus abuelos</b> y otros familiares, siempre que sea por su bien. Si te lo están negando, pregunta qué aplica en el tuyo.', 104)}
    ${cta('etiqueta a tu abue 💚', 340, '#fff', 60)}
    ${fin()}</div>`,
  b: () => oferta(VERDE, `El amor de abuela <span class="is" style="color:${VINO}">también tiene derechos.</span>`, 'abuela', { cara: 'sonrie' }) },

'05-frente-a-los-ninos': {
  a: () => { const regla = (x, y, ic, t, bg, r) => caja(x, y, 470, 230, bg, `<div class="ab" style="left:20px;top:16px;font-size:58px">${ic}</div><div class="ab g" style="left:110px;right:18px;top:26px;font-size:36px;line-height:1.12;color:${T}">${t}</div>`, r);
    return `<div class="p" style="background:${ROSA}">${tags('REGLAS DE ORO', 'DIVORCIO CON HIJOS')}
    ${titulo(`Lo que <span class="is" style="color:#fff">NO</span> se hace frente a los niños durante un divorcio:`, 120, 56)}
    ${regla(56, 320, '🗣️', 'hablar mal de su papá o su mamá', '#fff', -1.5)}
    ${regla(554, 320, '📨', 'usarlos de mensajeros (“dile a tu papá que…”)', AM, 1.5)}
    ${regla(56, 580, '⚖️', 'pedirles que elijan con quién quieren estar', AM, 1)}
    ${regla(554, 580, '🕵️', 'preguntarles qué hace tu ex en su casa', '#fff', -1)}
    ${PER('nina', 330, 840, 150, { cara: 'tierna', izq: 'abajo', der: 'saluda' }, 0, 6)}${PER('monita', 520, 830, 170, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }, 0, 6)}
    ${dato('Las niñas y niños tienen derecho a <b>ser escuchados</b> en lo que les afecta, según su edad y madurez (Convención sobre los Derechos del Niño, art. 12). Escucharlos no es ponerlos a elegir.', 104, '🤍 lo que sí debes saber:')}
    ${fin()}</div>`; },
  b: () => oferta(ROSA, `Separarse bien también es <span class="is" style="color:#fff">cuidar a tus hijos.</span>`, 'nina') },

'06-calendario-convivencias': {
  a: () => { const mes = (x, y, ic, t, sub, bg) => caja(x, y, 300, 200, bg, `<div class="ab" style="left:16px;top:12px;font-size:48px">${ic}</div><div class="ab br" style="left:16px;top:76px;font-size:32px;color:${T}">${t}</div><div class="ab g" style="left:16px;top:118px;right:12px;font-size:30px;color:${VINO}">${sub}</div>`);
    return `<div class="p" style="background:${AMAR}">${tags('ANTES DE QUE LLEGUE LA FECHA', 'FAMILIAR')}
    ${titulo(`Fechas que causan pleito <span class="is" style="color:${VINO}">si no están por escrito:</span>`, 120, 60)}
    ${mes(56, 310, '🎂', 'Cumpleaños', '¿con quién parten el pastel?', '#fff')}
    ${mes(390, 310, '🌴', 'Semana Santa', '¿quién se los lleva a la playa?', '#FFE3EE')}
    ${mes(724, 310, '☀️', 'Verano', '¿cuántas semanas cada quien?', '#fff')}
    ${mes(56, 540, '💐', 'Día de mamá', 'y el de papá también', '#E3F4EA')}
    ${mes(390, 540, '🎄', 'Navidad', '¿24 o 25?', '#fff')}
    ${mes(724, 540, '🎆', 'Año Nuevo', 'el que no tuvo Navidad', '#FFE3EE')}
    ${PER('monita', 380, 770, 210, { cara: 'guino', izq: 'cintura', der: 'pluma', fx: ['chispas'] }, 0, 6)}
    ${nube(620, 800, 400, 'por escrito y antes. nunca a última hora ✍️', 'der', '#fff', 34, 2)}
    ${dato('Un <b>convenio aprobado por el juez</b> puede fijar días, horarios y vacaciones. Así todos saben qué esperar, sobre todo los niños.', 104)}
    ${fin()}</div>`; },
  b: () => oferta(AMAR, `Un calendario claro <span class="is" style="color:${VINO}">es paz para todos.</span>`, 'mama', { cara: 'sonrie' }) },
};

if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const [n, { a, b: o }] of Object.entries(PIEZAS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    for (const [suf, f] of [['-1', a], ['-2-oferta', o]]) { await p.setContent(`<html><head>${css}</head><body>${defs}${f()}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250); await p.screenshot({ path: `${OUT}${n}${suf}.png` }); }
    console.log(n);
  }
  await b.close();
})();
