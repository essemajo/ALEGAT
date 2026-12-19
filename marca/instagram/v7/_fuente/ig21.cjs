// v21 — 3 publicaciones fijadas (crema, fila de "portada" del perfil) + 6 memes nuevos con personas.
// Cada publicación = carrusel: lámina 1 + lámina 2 con la primera consulta $199.
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, gotas, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const { oferta, PER, nube, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const OUT = '/home/user/alegato/marca/instagram/v21/';
const CREMA = '#F6EEE3';
const papa = { peinado: 'corto', pelo: '#2A1F1A', piel: '#C9906A', ropa: 'camisa', saco: '#4F7FC9', barba: '#3A2C24', rubor: .3 };
const hijo = { peinado: 'corto', pelo: '#1E1A18', piel: '#D19A74', sueter: true, saco: '#5E6B7A', rubor: .3 };
const senora = { peinado: 'cola', pelo: '#1E1A18', piel: '#B98966', ropa: 'blusa', saco: '#3D8B6E', rubor: .4, arrugas: true };
const P = (o, x, y, w, c = {}, r = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic({ ...o, ...c })}</div>`;
const chk = (y, txt, x = 70, w = 940, fs = 40) => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;color:${T};z-index:5;display:flex;gap:16px;align-items:flex-start"><span style="flex:none;width:48px;height:48px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-flex;align-items:center;justify-content:center;color:#1E8A4C;font-size:40px">✔</span><span>${txt}</span></div>`;
const fijado = `<div class="ab" style="right:56px;top:54px;z-index:6;font:700 24px Inter;letter-spacing:.06em;color:${VINO}">📌 FIJADO</div>`;

const PIEZAS = {
// ───────── FIJADOS (crema) ─────────
'F1-hola-somos-ampara': {
  a: () => `<div class="p" style="background:${CREMA}">${tags('HOLA 👋', 'EMPIEZA AQUÍ')}${fijado}
    ${titulo(`Somos Ampara: <span class="is" style="color:${VINO}">una abogada contigo, desde tu casa.</span>`, 120, 66)}
    ${MON(640, 330, 380, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['chispas'] })}
    ${D('estrella', 590, 330, 1, AM)}${D('corazon', 980, 330, 1, ROSA)}
    ${caja(56, 360, 560, 560, '#fff', `<div class="ab g" style="left:26px;top:18px;font-size:42px;color:${VINO}">así de fácil:</div>
      <div class="ab" style="left:26px;right:20px;top:86px;font:500 32px/1.35 Inter;color:${T}">
      <b class="br" style="font-size:44px">1.</b> Agendas desde el link de la bio<br><br>
      <b class="br" style="font-size:44px">2.</b> Platicas por videollamada, llamada o WhatsApp<br><br>
      <b class="br" style="font-size:44px">3.</b> Te llevas tus opciones y un resumen por escrito</div>`, -1.5)}
    ${cta('Penal · Civil · Familiar', 380, AM, 60)}
    ${dato('No tienes que saber de leyes ni contarlo perfecto: <b>para eso estamos</b>. Atendemos en Sonora, Baja California y Baja California Sur.', 104, '🤍 lo importante:')}
    ${fin()}</div>`,
  b: () => oferta(CREMA, `Tu primera plática <span class="is" style="color:${VINO}">cuesta menos que un antojo.</span>`, 'vale') },

'F2-somos-nosotros': {
  a: () => `<div class="p" style="background:${CREMA}">${tags('ANTI-ESTAFAS', 'IMPORTANTE')}${fijado}
    ${titulo(`¿Cómo saber que <span class="is" style="color:${VINO}">de verdad somos nosotros?</span>`, 120, 66)}
    ${MON(790, 290, 230, { cara: 'sospecha', izq: 'cintura', der: 'lupa' })}
    ${boom(760, 330, 56, AM, '👀', 40, 8)}
    ${chk(320, 'Nuestra abogada tiene <b>cédula profesional</b>: búscala en el Registro Nacional de Profesionistas (SEP).', 70, 640, 36)}
    ${chk(480, 'Solo atendemos por <b>esta cuenta y el link de la bio</b>.', 70, 640, 36)}
    ${chk(660, 'El pago se hace <b>dentro de la app</b>, nunca a una cuenta que te pasen por otro lado.', 70, 940, 36)}
    ${chk(790, 'Nadie serio te pide un <b>“pago urgente para liberar”</b> ni te <b>garantiza</b> ganar.', 70, 940, 36)}
    ${dato('Las estafas con perfiles falsos de abogados van en aumento. <b>Si algo te huele raro, pregúntanos aquí</b> antes de pagar nada.', 104, '🛡️ cuídate:')}
    ${fin()}</div>`,
  b: () => oferta(CREMA, `Con nosotros, <span class="is" style="color:${VINO}">todo claro desde el inicio.</span>`, 'ana') },

'F3-en-que-te-ayudamos': {
  a: () => { const col = (x, area, bg, items, o) => caja(x, 330, 310, 620, bg, `<div class="ab br" style="left:0;right:0;top:20px;text-align:center;font-size:46px;color:${T}">${area}</div>
      <div class="ab g" style="left:20px;right:16px;top:90px;font-size:33px;line-height:1.25;color:${T}">${items.map(i => '• ' + i).join('<br>')}</div>
      <div class="ab" style="left:70px;top:380px;width:170px;height:238px">${lic(o)}</div>`);
    return `<div class="p" style="background:${CREMA}">${tags('SERVICIOS', 'SONORA · BC · BCS')}${fijado}
    ${titulo(`¿En qué te <span class="is" style="color:${VINO}">podemos ayudar?</span>`, 120, 70)}
    ${col(46, 'Penal', CORAL, ['te denunciaron o quieres denunciar', 'detuvieron a un familiar', 'te llegó un citatorio del MP'], { ...hijo, cara: 'preocupa', izq: 'mejilla' })}
    ${col(385, 'Civil', AZUL, ['contratos y rentas', 'deudas y cobranza', 'testamento e intestado'], { ...papa, cara: 'piensa', izq: 'barbilla', der: 'papel' })}
    ${col(724, 'Familiar', VERDE, ['divorcio', 'pensión alimenticia', 'custodia y convivencias'], { cara: 'tierna', izq: 'cintura', der: 'corazon' })}
    ${dato('¿No sabes en cuál cae tu caso? <b>No pasa nada</b>: cuéntanos y te orientamos.', 104, '🤍 tranqui:')}
    ${fin()}</div>`; },
  b: () => oferta(CREMA, `Tu caso, <span class="is" style="color:${VINO}">en palabras sencillas.</span>`, 'abuela', { cara: 'sonrie' }) },

// ───────── MEMES NUEVOS ─────────
'01-primera-navidad': {
  a: () => `<div class="p" style="background:${LILA}">${tags('ACOMPAÑAMIENTO', 'DICIEMBRE')}
    ${titulo(`Primera Navidad <span class="is" style="color:#fff">después del divorcio:</span>`, 120, 64)}
    <svg class="ab" style="left:430px;top:420px;z-index:2" width="220" height="300" viewBox="0 0 220 300"><g filter="url(#lapiz)" stroke="${T}" stroke-width="5"><path d="M110 20 L40 130 H80 L20 230 H200 L140 130 H180 Z" fill="#3D8B6E"/><rect x="92" y="230" width="36" height="50" fill="#8B5E3C"/>${[[90,110,'#FF3B3B'],[130,160,AM],[70,200,ROSA],[150,205,'#7FB4FF']].map(([x,y,c]) => `<circle cx="${x}" cy="${y}" r="11" fill="${c}"/>`).join('')}<path d="M110 0 l8 16 l18 2 l-13 12 l4 18 l-17 -9 l-17 9 l4 -18 l-13 -12 l18 -2z" fill="${AM}"/></g></svg>
    ${PER('vale', 100, 450, 320, { cara: 'tierna', izq: 'abajo', der: 'mejilla' })}
    ${PER('monita', 660, 440, 340, { cara: 'tierna', izq: 'hombro', der: 'corazon', fx: ['corazones'] })}
    ${nube(70, 300, 480, '“se siente raro, ¿verdad?”', 'izq', '#fff', 40, -2)}
    ${nube(600, 290, 420, 'raro también es válido. y ya es un comienzo', 'der', AM, 36, 3)}
    ${dato('Si hay hijos, <b>poner por escrito los días de convivencia en vacaciones</b> evita peleas de último minuto. Un convenio aprobado por el juez da certeza a todos.', 104, '🎄 para estas fechas:')}
    ${fin()}</div>`,
  b: () => oferta(LILA, `Este diciembre, <span class="is" style="color:#fff">una preocupación menos.</span>`, 'vale') },

'02-papa-convivencias': {
  a: () => `<div class="p" style="background:${AZUL}">${tags('MEME LEGAL', 'FAMILIAR')}
    ${titulo(`El papá que sí quiere ver a sus hijos <span class="is" style="color:#fff">en Navidad, pero “no le toca”:</span>`, 120, 56)}
    ${P(papa, 90, 430, 320, { cara: 'preocupa', izq: 'mejilla', der: 'cel' })}
    ${nube(60, 330, 460, '“¿y si ella no me deja verlos?” 😔', 'izq', '#fff', 38, -2)}
    ${PER('monita', 620, 450, 360, { cara: 'feliz', izq: 'cintura', der: 'senala', fx: ['chispas'] })}
    ${nube(600, 320, 420, 'la convivencia es derecho de tus hijos, no un premio 💙', 'der', AM, 36, 3)}
    ${PER('nina', 470, 680, 160, { cara: 'feliz', izq: 'abajo', der: 'saluda' })}
    ${dato('Si hay convenio, <b>ahí suelen estar los días de convivencia</b>. Si no lo hay o no se cumple, <b>se puede pedir ante el juez familiar</b>. Lo que importa es el bienestar de los niños.', 104)}
    ${fin()}</div>`,
  b: () => oferta(AZUL, `Para papás también. <span class="is" style="color:#fff">Lo vemos contigo.</span>`, 'nina') },

'03-detuvieron-a-mi-hijo': {
  a: () => `<div class="p" style="background:${CORAL}">${tags('ACOMPAÑAMIENTO', 'PENAL')}
    ${titulo(`Cuando te llaman a las 2 a.m.: <span class="is" style="color:#fff">“detuvieron a tu hijo”.</span>`, 120, 60)}
    ${P(senora, 80, 430, 320, { cara: 'shock', izq: 'mejilla', der: 'cel', fx: ['sudor'] })}
    ${PER('monita', 600, 440, 360, { cara: 'tierna', izq: 'cintura', der: 'alto' })}
    ${nube(540, 300, 480, 'respira. primero: ¿a qué Ministerio Público lo llevaron?', 'der', '#fff', 36, 2)}
    ${caja(70, 330, 420, 100, AM, `<div class="ab g" style="left:18px;top:16px;font-size:38px;color:${T}">📞 2:07 a.m. … 😰</div>`, -3)}
    ${dato('Tiene derecho a <b>guardar silencio</b> y a tener <b>una persona defensora</b> desde que lo detienen (Constitución, art. 20, apartado B). Pregunta dónde está y busca orientación de inmediato.', 104, '⚖️ lo que sí debes saber:')}
    ${fin()}</div>`,
  b: () => oferta(CORAL, `En los peores momentos, <span class="is" style="color:#fff">no tienes que pensar a solas.</span>`, 'ana') },

'04-lo-que-dices': {
  a: () => { const fila = (y, dice, oye) => `<div class="ab" style="left:50px;right:50px;top:${y}px;height:120px;z-index:4;display:flex;gap:14px">
      <div class="g" style="flex:1;background:#fff;border:4px solid ${T};border-radius:18px;padding:10px 16px;font-size:31px;color:${T};display:flex;align-items:center">${dice}</div>
      <div class="br" style="flex:none;font-size:46px;align-self:center">→</div>
      <div class="g" style="flex:1;background:${VINO};border:4px solid ${T};border-radius:18px;padding:10px 16px;font-size:31px;color:#fff;display:flex;align-items:center">${oye}</div></div>`;
    return `<div class="p" style="background:${AMAR}">${tags('MEME LEGAL', 'TODAS LAS ÁREAS')}
    ${titulo(`Lo que tú dices <span class="is" style="color:${VINO}">vs. lo que la abogada escucha:</span>`, 120, 60)}
    ${fila(300, '“nomás firmé un papelito”', '¿pagaré, contrato o renuncia? ¿tienes copia?')}
    ${fila(440, '“mi ex no me deja ver a los niños”', 'convivencias: se pueden pedir ante el juez')}
    ${fila(580, '“me llegó una carta fea del banco”', '¿es cobranza, requerimiento o un citatorio?')}
    ${fila(720, '“mi suegra dice que la casa es suya”', '¿a nombre de quién está la escritura?')}
    ${P(papa, 90, 860, 150, { cara: 'risa', izq: 'mejilla', der: 'papel' }, -4)}${PER('monita', 300, 860, 150, { cara: 'guino', izq: 'cintura', der: 'pulgar' }, 4)}
    ${dato('Ningún detalle es tonto. <b>Lleva todos los papeles que tengas</b>, aunque no sepas qué son: así se entiende tu caso más rápido.', 104)}
    ${cta('¿cuál has dicho tú? 😅', 320, '#fff', 60)}
    ${fin()}</div>`; },
  b: () => oferta(AMAR, `Dilo como te salga. <span class="is" style="color:${VINO}">Nosotros lo traducimos.</span>`, 'tia', { cara: 'sonrie' }) },

'05-ex-11pm': {
  a: () => { const msj = (y, t, h) => `<div class="ab" style="left:90px;top:${y}px;max-width:520px;z-index:4;background:#fff;border:4px solid ${T};border-radius:22px 22px 22px 6px;padding:10px 18px;font:500 30px/1.3 Inter;color:${T}">${t}<div style="font-size:20px;color:#8A817B;text-align:right">${h}</div></div>`;
    return `<div class="p" style="background:${VERDE}">${tags('MEME LEGAL', 'FAMILIAR')}
    ${titulo(`Tu ex a las 11 p.m. <span class="is" style="color:${VINO}">como si nada:</span>`, 120, 64)}
    ${caja(56, 280, 620, 560, '#E9F5EE', '', -1)}
    ${msj(310, 'hola 👀', '11:02 p.m.')}${msj(410, '¿estás despierta?', '11:03 p.m.')}${msj(510, 'necesito que hablemos de la casa', '11:09 p.m.')}${msj(630, 'si no contestas vas a ver 😠', '11:31 p.m.')}
    ${PER('monita', 700, 420, 320, { cara: 'enojada', izq: 'cintura', der: 'cel', fx: ['enojo'] })}
    ${nube(690, 290, 340, 'captura. fecha. hora. guardado. 📸', 'der', AM, 36, 3)}
    ${dato('Guarda capturas con fecha y hora y <b>no borres la conversación</b>: pueden servir como prueba. Si hay amenazas, se puede denunciar y pedir medidas de protección. <b>Si estás en peligro, llama al 911.</b>', 104)}
    ${fin()}</div>`; },
  b: () => oferta(VERDE, `Tu tranquilidad <span class="is" style="color:${VINO}">también es un derecho.</span>`, 'ana') },

'06-senales': {
  a: () => `<div class="p" style="background:${ROSA}">${tags('SEÑALES', 'TODAS LAS ÁREAS')}
    ${titulo(`Señales de que ya <span class="is" style="color:#fff">necesitas preguntarle a una abogada:</span>`, 120, 58)}
    ${chk(330, 'llevas 3 noches googleando tu problema', 70, 620, 38)}
    ${chk(440, 'el grupo de WhatsApp familiar ya opinó', 70, 620, 38)}
    ${chk(550, 'escondiste un citatorio en el cajón 🙈', 70, 620, 38)}
    ${chk(660, 'te sabes de memoria cuánto te deben', 70, 620, 38)}
    ${chk(770, 'ya ni duermes pensando en eso', 70, 620, 38)}
    ${PER('monita', 700, 440, 330, { cara: 'ceja', izq: 'cintura', der: 'senala' })}
    ${boom(880, 430, 70, AM, '¡5/5!', 32, 10)}
    ${dato('Muchos trámites tienen <b>plazos que corren aunque no abras el sobre</b>. Preguntar a tiempo casi siempre sale más barato que arreglar después.', 104)}
    ${cta('¿cuántas marcaste? 👇', 330, '#fff', 60)}
    ${fin()}</div>`,
  b: () => oferta(ROSA, `Si marcaste aunque sea una, <span class="is" style="color:#fff">platiquemos.</span>`, 'mama', { cara: 'sonrie' }) },
};

module.exports = { PIEZAS, CREMA };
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
