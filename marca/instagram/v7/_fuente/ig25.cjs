// v25 — Navidad y Año Nuevo: 8 memes de la monita + su lámina 2 de $199.
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, D, boom, confeti } = require('./comun17.cjs');
const { oferta, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const { VS, CHECK, GRID, SCENE, it, ch, BLANCO, ROSITA, MENTA, PJ } = require('./ig24.cjs');
const OUT = '/home/user/alegato/marca/instagram/v25/';
const ROSA_F = '#FF8FB8';
Object.assign(PJ, {
  primo: { peinado: 'corto', pelo: '#2A1F1A', piel: '#D9A07E', sueter: true, saco: '#C0504D', rubor: .35 },
  cunado: { peinado: 'corto', pelo: '#1E1A18', piel: '#C9906A', ropa: 'camisa', saco: '#3D8B6E', barba: '#2A1F1A', rubor: .3 },
});
// guirnalda de foquitos colgando del borde de arriba
const luces = () => {
  const cs = ['#FF3B3B', '#FFD23F', '#3D8B6E', '#4F7FC9', '#FF8FB8', '#fff'];
  let path = 'M-10 6', bulbs = '';
  for (let i = 0; i < 12; i++) { const x0 = i * 92 - 10, x1 = x0 + 92; path += ` Q${x0 + 46} 44 ${x1} 6`; const bx = x0 + 46, by = 26;
    bulbs += `<g transform="translate(${bx} ${by}) rotate(${i % 2 ? 10 : -10})"><rect x="-6" y="0" width="12" height="9" rx="2" fill="#6B5D55"/><ellipse cx="0" cy="22" rx="10" ry="15" fill="${cs[i % cs.length]}" stroke="${T}" stroke-width="3"/></g>`; }
  return `<svg class="ab" style="left:0;top:0;z-index:8" width="1080" height="70" viewBox="0 0 1080 70"><g filter="url(#lapiz)"><path d="${path}" fill="none" stroke="${T}" stroke-width="4"/>${bulbs}</g></svg>`;
};
const nieve = (n = 18, seed = 7) => { let s = seed, o = ''; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < n; i++) o += `<div class="ab" style="left:${Math.round(r() * 1020)}px;top:${Math.round(90 + r() * 1100)}px;width:${8 + Math.round(r() * 8)}px;height:${8 + Math.round(r() * 8)}px;border-radius:50%;background:#fff;opacity:.55;z-index:1"></div>`; return o; };
const fest = (m) => ({ ...m, extra: (m.extra || '') + luces() + nieve() });
const uvas = (items) => items.map((t, i) => { const col = i < 6 ? 0 : 1, row = i % 6;
  return `<div class="ab g" style="left:${60 + col * 480}px;top:${300 + row * 92}px;width:450px;z-index:5;display:flex;gap:12px;align-items:center;font-size:31px;line-height:1.1;color:${T}"><span style="flex:none;width:60px;height:60px;border-radius:50%;border:4px solid ${T};background:radial-gradient(circle at 35% 30%,#C8A6F0,#7B4BB8 70%);color:#fff;font:800 28px 'Bricolage Grotesque';display:inline-flex;align-items:center;justify-content:center">${i + 1}</span><span>${t}</span></div>`; }).join('');

const PIEZAS = {
'01-aguinaldo-y-pension': { t: SCENE, m: fest({ bg: AZUL, tag: 'NAVIDAD', area: 'FAMILIAR', title: `Llegó el aguinaldo… ${it('¿y la pensión?')}`, fs: 66,
  chars: [['papa', 70, 470, 280, { cara: 'feliz', izq: 'abajo', der: 'cel', fx: ['chispas'] }], ['monita', 660, 450, 330, { cara: 'ceja', izq: 'cintura', der: 'senala' }]],
  bubbles: [[50, 310, 450, '“el aguinaldo es MÍO, es para mis regalitos” 🎁', 'izq', BLANCO, 32, -2], [600, 300, 440, 'si la pensión es un porcentaje, normalmente incluye el aguinaldo 👀', 'der', AM, 30, 3]],
  extra: `${D('estrella', 420, 520, 1, AM)}<div class="ab" style="left:400px;top:700px;font-size:90px;z-index:4">🎄</div>`,
  dato: 'Cuando la pensión se fijó como <b>porcentaje de los ingresos</b>, por lo general también se aplica al aguinaldo y a otras prestaciones. Revisa qué dice tu convenio o sentencia.' }),
  o: [AZUL, `Que esta Navidad ${it('no falte lo de los niños.')}`, 'mama', { cara: 'sonrie' }] },

'02-posada-y-volante': { t: VS, m: fest({ bg: CORAL, tag: 'POSADAS', area: 'PENAL', title: `Después de la posada: ${it('elige tu final')}`, fs: 64,
  L: { h: '🚕 FINAL FELIZ', bg: BLANCO, txt: 'pides taxi o te lleva quien no tomó<br>llegas a casa<br>amaneces con <b>recalentado</b> 🫔', c: ['primo', 140, 300, 200, { cara: 'feliz', izq: 'abajo', der: 'pulgar' }] },
  R: { h: '🚔 FINAL NO TAN FELIZ', bg: AM, txt: '“yo estoy bien, son 2 cheves”<br>alcoholímetro, multa…<br>o algo peor', c: ['cunado', 140, 300, 200, { cara: 'muerta', izq: 'mejilla', der: 'abajo', fx: ['sudor'] }] },
  chars: [['monita', 420, 820, 200, { cara: 'guino', izq: 'cintura', der: 'pulgar' }, 0, 6]],
  dato: 'Manejar con alcohol puede costarte multa o arresto, y si chocas y hay <b>lesionados o daños</b>, puede convertirse en un <b>delito</b>. Si tomas, no manejes: conductor designado o taxi.' }),
  o: [CORAL, `Que tu única cruda ${it('sea la de las uvas.')}`, 'vale'] },

'03-navidad-aqui-ano-nuevo-alla': { t: SCENE, m: fest({ bg: VERDE, tag: 'VACACIONES', area: 'FAMILIAR', title: `¿Navidad con quién? ${it('¿Año Nuevo con quién?', VINO)} 🎄`, fs: 62,
  body: caja(56, 320, 440, 300, BLANCO, `<div class="ab br" style="left:20px;top:16px;font-size:30px;color:${T}">📅 diciembre</div><div class="ab g" style="left:20px;right:16px;top:66px;font-size:32px;line-height:1.35;color:${T}">24-25: con mamá 🎄<br>31-1: con papá 🎆<br><b>y el próximo año, al revés</b></div>`, -2),
  chars: [['nina', 540, 560, 200, { cara: 'feliz', izq: 'arriba', der: 'abajo' }], ['monita', 720, 440, 310, { cara: 'tierna', izq: 'cintura', der: 'carpeta', fx: ['corazones'] }]],
  bubbles: [[620, 300, 410, 'lo mejor: acordarlo antes y por escrito 💚', 'der', AM, 32, 3]],
  dato: 'Si tienen convenio, se sigue lo que dice para vacaciones y fechas especiales. Si no, pónganse de acuerdo por escrito. Si el niño viaja <b>fuera del país sin sus papás</b> o con otra persona, el INM pide el <b>formato SAM</b>.' }),
  o: [VERDE, `Las fiestas son ${it('para que ellos las disfruten.', VINO)}`, 'nina', { cara: 'feliz' }] },

'04-regalos-garantia': { t: CHECK, m: fest({ bg: ROSA_F, tag: 'REGALOS', area: 'CIVIL', title: `Antes de envolver ${it('el regalo:')} 🎁`, fs: 68,
  items: ['guarda el <b>ticket o la factura</b>', 'pide la póliza de garantía', 'pregunta la política de cambios', 'prueba que funcione antes de salir', 'foto del empaque si compras en línea'],
  chars: [['monita', 730, 440, 290, { cara: 'feliz', izq: 'cintura', der: 'papel', fx: ['chispas'] }]],
  bubbles: [[700, 300, 340, 'el ticket es tu mejor regalo 🧾', 'der', BLANCO, 34, 3]],
  extra: `<div class="ab" style="left:820px;top:860px;font-size:90px;z-index:6">🎁</div>`,
  dato: 'Si un producto sale defectuoso tienes derecho a <b>reparación, cambio o devolución</b>, y la garantía no puede ser menor a <b>90 días</b> (Ley Federal de Protección al Consumidor). Cambiarlo solo porque no te gustó depende de la tienda.' }),
  o: [ROSA_F, `Regala tranquilidad: ${it('pregúntanos.')}`, 'tia', { cara: 'sonrie' }] },

'05-estafas-navidenas': { t: GRID, m: fest({ bg: AMAR, tag: 'CUIDADO', area: 'PENAL', title: `Estafas que también ${it('llegan en Navidad', VINO)} 🎅:`, fs: 62,
  cards: [['📦', 'El paquete', '“tu envío está retenido, paga $35”'], ['🛍️', 'La oferta', 'iPhone a $2,000 “solo hoy”'], ['🎄', 'El apartado', '“deposita para apartar el arbolito”'], ['🎁', 'El sorteo', '“¡ganaste! danos tus datos”'], ['💌', 'El intercambio', 'cadena de regalos “manda 1, recibe 36”'], ['🔒', 'El “banco”', '“confirma tu NIP para tu aguinaldo”']], rh: 275, sfs: 26,
  chars: [['monita', 860, 850, 150, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }, 0, 6]],
  dato: 'Compra solo en sitios oficiales, no des clic en ligas de mensajes y <b>nunca compartas tu NIP</b>. Si ya pagaste, llama a tu banco de inmediato y presenta tu denuncia.' }),
  o: [AMAR, `Si ya caíste, no te culpes. ${it('Te orientamos.', VINO)}`, 'abuela', { cara: 'sonrie' }] },

'06-preguntas-de-la-cena': { t: GRID, m: fest({ bg: LILA, tag: 'CENA DE NAVIDAD', area: 'CIVIL · FAMILIAR', title: `Las preguntas ${it('de la cena de Navidad:')}`, fs: 62,
  cards: [['👵', 'La abuela', '“¿y para cuándo la boda?”'], ['🧔', 'El tío', '“¿y quién se queda con la casa?”'], ['🙋', 'El primo', '“¿me prestas? te pago en enero”'], ['🧐', 'El cuñado', '“yo sé de leyes, demándalo”'], ['👩', 'La tía', '“¿y tu ex sí da pensión?”'], ['🍿', 'La monita', '“las preguntas legales, mejor con nosotros”', AM]], rh: 275, sfs: 26,
  chars: [['abuela', 860, 850, 150, { cara: 'risa', izq: 'abajo', der: 'abajo' }, 0, 6]],
  dato: '¿Préstamo “para enero”? <b>Pónganlo por escrito</b>, con un recibo o pagaré. ¿Herencia? Un <b>testamento</b> evita pleitos. Y los consejos del cuñado… mejor confírmalos 😉' }),
  o: [LILA, `Feliz Navidad. ${it('Aquí estamos cuando lo necesites.')}`, 'abuela', { cara: 'sonrie' }] },

'07-balazos-al-aire': { t: SCENE, m: fest({ bg: AZUL, tag: 'AÑO NUEVO', area: 'PENAL', title: `“Para celebrar, ${it('unos balazos al aire')}”. NO. 🚫`, fs: 62,
  body: `<svg class="ab" style="left:120px;top:330px;z-index:2" width="380" height="380" viewBox="0 0 380 380"><g filter="url(#lapiz)" fill="none" stroke="${T}" stroke-width="5" stroke-linecap="round"><path d="M60 360 Q190 -40 320 360" stroke-dasharray="16 14"/><path d="M300 320 l20 40 l20-38"/></g><text x="0" y="60" font-family="Gaegu" font-weight="700" font-size="34" fill="${T}">lo que sube…</text><text x="250" y="60" font-family="Gaegu" font-weight="700" font-size="34" fill="#FF3B3B">…baja</text></svg>`,
  chars: [['monita', 650, 450, 340, { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] }]],
  bubbles: [[580, 300, 460, 'una bala perdida puede matar a alguien lejos de ahí', 'der', BLANCO, 32, 3]],
  extra: `${D('estrella', 110, 760, 1.4, AM)}${D('chispa', 180, 700, 1, BLANCO)}${D('estrella', 520, 440, 1, BLANCO)}${boom(400, 780, 70, AM, '¡NO!', 34, -8)}`,
  dato: 'Las balas disparadas al aire caen y <b>pueden herir o matar</b>. Portar un arma sin licencia es delito federal y disparar puede ser otro delito. Si escuchas disparos, resguárdate y llama al <b>911</b>.' }),
  o: [AZUL, `Celebra con ruido, ${it('no con riesgo.')}`, 'vale'] },

'08-12-uvas-12-propositos': { t: SCENE, m: fest({ bg: VERDE, tag: 'AÑO NUEVO', area: 'PENAL · CIVIL · FAMILIAR', title: `12 uvas, ${it('12 propósitos legales', VINO)} 🍇`, fs: 64,
  body: uvas(['haz tu testamento', 'junta tus papeles en una carpeta', 'préstamos: siempre por escrito', 'la pensión, al corriente', 'revisa escritura y predial', 'registra a tu bebé', 'guarda el IMEI de tu cel', 'lee antes de firmar', 'no seas aval a ciegas', 'cambia tus contraseñas', 'pregunta antes de que crezca', 'cuídate tú también 💚']),
  extra: confeti(60, 880, 760, 110, 16),
  chars: [['monita', 880, 830, 150, { cara: 'feliz', izq: 'aplaude', der: 'aplaude', fx: ['chispas'] }, 0, 6]],
  dato: '¿Cuál te falta? Escríbelo en los comentarios 👇 Empezar el año con tus papeles en orden te puede <b>ahorrar muchos problemas</b> (y muchos corajes).' }),
  o: [VERDE, `Feliz 2027. ${it('Que este año empiece en orden.', VINO)}`, 'mama', { cara: 'sonrie' }] },
};

if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const [n, { t, m, o }] of Object.entries(PIEZAS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    for (const [suf, html] of [['-1', t(m)], ['-2-oferta', oferta(...o)]]) { await p.setContent(`<html><head>${css}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}${n}${suf}.png` }); }
    console.log(n);
  }
  await b.close();
})();
module.exports = { PIEZAS };
