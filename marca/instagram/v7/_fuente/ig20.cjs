// v20 — Carruseles de 2: (1) meme con personas y acompañamiento + (2) lámina de primera consulta $199
// También: láminas de oferta genéricas por color para emparejar con los memes anteriores (v16–v19).
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, gotas, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const { P } = require('./familia.cjs');
const OUT = '/home/user/alegato/marca/instagram/v20/';
const AZUL = '#7FB4FF', VERDE = '#7CDBA8', LILA = '#C9A2FF', CORAL = '#FF8A65', AMAR = '#FFD23F';
const caja = (x, y, w, h, bg, inner, r = 0, z = 2) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border:5px solid ${T};border-radius:24px;box-shadow:7px 7px 0 ${T};overflow:hidden;transform:rotate(${r}deg);z-index:${z}">${inner}</div>`;
const per = (k, c = {}) => k === 'monita' ? { ...c } : { ...P[k].o, ...c };
const PER = (k, x, y, w, c = {}, r = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic(per(k, c))}</div>`;
const nube = (x, y, w, html, cola = 'izq', bg = '#fff', fs = 40, r = -2) => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;z-index:7;background:${bg};border:5px solid ${T};border-radius:${cola === 'izq' ? '30px 30px 30px 6px' : '30px 30px 6px 30px'};padding:16px 22px;font-size:${fs}px;color:${T};box-shadow:6px 6px 0 ${T};transform:rotate(${r}deg)">${html}</div>`;

// ─────────────── LÁMINA 2: primera consulta $199 ───────────────
// Sin urgencia falsa ni promesas: qué incluye, cómo es, dónde y cómo pedirla.
const oferta = (bg, gancho, persona = 'vale', pc = {}) => `<div class="p" style="background:${bg}">
  ${D('estrella', 60, 1180, 1.1, '#fff')}${D('corazon', 960, 1185, 1, ROSA)}
  <div class="ab" style="left:56px;top:56px;z-index:6"><span style="display:inline-block;font:700 24px Inter;letter-spacing:.06em;padding:8px 18px;border-radius:30px;background:#fff;color:${T};border:3px solid ${T}">SIGUIENTE PASO →</span></div>
  <div class="ab br" style="left:56px;right:56px;top:130px;font-size:60px;color:${T};z-index:6">${gancho}</div>
  <div class="ab" style="left:50px;right:50px;top:320px;height:700px;background:#FFFDF6;border:5px solid ${T};border-radius:30px;box-shadow:10px 10px 0 ${T};z-index:4">
    <div class="ab g" style="left:40px;top:26px;font-size:44px;color:${VINO}">tu primera consulta</div>
    <div class="ab" style="left:34px;top:84px;z-index:6;transform:rotate(-4deg);background:${AM};border:5px solid ${T};border-radius:26px;padding:4px 28px 10px;box-shadow:7px 7px 0 ${T}"><span class="br" style="font-size:130px;color:${T}">$199</span><span class="br" style="font-size:36px;color:${T}"> MXN</span></div>
    <div class="ab" style="left:40px;top:300px;width:580px;font:500 33px/1.55 Inter;color:${T}">
      ✔ te escuchamos <b>sin juzgarte</b><br>✔ te explicamos <b>tus opciones</b><br>✔ te llevas <b>un resumen escrito</b><br>✔ <b>videollamada, llamada</b><br>&nbsp;&nbsp;&nbsp;&nbsp;<b>o WhatsApp</b> 📱</div>
    <div class="ab" style="left:40px;right:40px;bottom:26px;font:500 24px/1.35 Inter;color:#6E6762">Penal · Civil · Familiar &nbsp;|&nbsp; Sonora, Baja California y BCS<br>Abogada con cédula profesional y 32 años de experiencia</div>
    ${PER('monita', 610, 40, 300, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['chispas'] })}
    ${PER(persona, 800, 230, 160, { cara: 'tierna', izq: 'abajo', der: 'abajo', ...pc })}</div>
  <div class="ab" style="left:50px;right:50px;top:1056px;z-index:6;background:${VINO};border:5px solid ${T};border-radius:40px;box-shadow:8px 8px 0 ${T};padding:16px 20px;text-align:center"><span class="br" style="font-size:42px;color:#fff">Escríbenos “199” por mensaje 💬</span><div class="g" style="font-size:32px;color:#FFE9B0">o agenda desde el link de la bio</div></div>
  ${fin()}</div>`;

// ─────────────── memes nuevos: personas + acompañamiento ───────────────
const PIEZAS = {
'01-cuando-por-fin-cuentas': {
  meme: () => `<div class="p" style="background:${LILA}">${tags('ACOMPAÑAMIENTO', 'TERNURITA')}
    ${titulo(`Cuando por fin le cuentas a alguien <span class="is" style="color:#fff">lo que llevas meses cargando:</span>`, 120, 56)}
    ${gotas(60, 360, 420, 300, 10)}
    ${PER('vale', 120, 470, 330, { cara: 'llora', izq: 'mejilla', der: 'mejilla' })}
    ${PER('monita', 520, 440, 380, { cara: 'tierna', izq: 'abrazo', der: 'hombro', fx: ['corazones'] })}
    ${nube(540, 300, 480, 'no tienes que cargarlo a solas. aquí estamos', 'der', '#fff', 40, 3)}
    ${D('corazon', 480, 420, 1, ROSA)}${D('flor', 980, 880, 1, AM)}
    ${dato('Hablarlo ya es un paso. Antes de la consulta, <b>escribe en una hoja qué pasó y qué te preocupa</b>: te ayuda a ordenar ideas y a no olvidar nada.', 104, '🤍 un consejo de la monita:')}
    ${fin()}</div>`,
  oferta: () => oferta(LILA, 'Cuéntalo con calma. <span class="is" style="color:#fff">Aquí te escuchamos.</span>', 'vale') },

'02-mama-6am': {
  meme: () => { const fila = (y, hora, txt, bg) => `<div class="ab" style="left:56px;top:${y}px;width:560px;z-index:4;display:flex;gap:14px;align-items:center"><span class="br" style="flex:none;min-width:150px;font-size:34px;background:${bg};border:4px solid ${T};border-radius:16px;padding:6px 10px;text-align:center">${hora}</span><span class="g" style="font-size:38px;color:${T}">${txt}</span></div>`;
  return `<div class="p" style="background:${AMAR}">${tags('MEME LEGAL', 'FAMILIAR')}
    ${titulo(`Un día normal de <span class="is" style="color:${VINO}">mamá que cría sola:</span>`, 120, 60)}
    ${fila(300, '6:00', 'lonche, uniforme, peinado ✔', '#fff')}${fila(385, '8:00', 'trabajo (y 40 pendientes) ✔', '#fff')}${fila(470, '3:00', 'tarea, comida, doctor ✔', '#fff')}${fila(555, '9:00', 'por fin se sienta… ✔', '#fff')}${fila(640, '¿pensión?', '🦗 🦗 🦗', ROSA)}
    ${PER('mama', 640, 330, 300, { cara: 'cansada', izq: 'abajo', der: 'mejilla', fx: ['zzz'] })}
    ${PER('bebe', 860, 560, 150, { cara: 'feliz', izq: 'palma', der: 'palma' })}
    ${PER('monita', 610, 700, 260, { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] }, 0, 5)}
    ${nube(80, 760, 480, 'la monita: “eso NO se queda así” ✋', 'der', '#fff', 40, -2)}
    ${dato('La pensión es un derecho de tus hijos. <b>Si no se paga, se puede pedir ante un juez</b>, aunque nunca se hayan casado.', 104)}
    ${fin()}</div>`; },
  oferta: () => oferta(AMAR, 'Tú ya haces todo. <span class="is" style="color:${VINO}">Esto déjanoslo revisar contigo.</span>', 'mama', { cara: 'sonrie' }) },

'03-abuela-testamento': {
  meme: () => `<div class="p" style="background:${VERDE}">${tags('MEME LEGAL', 'CIVIL')}
    ${titulo(`La abuela cuando le hablas <span class="is" style="color:${VINO}">de hacer su testamento:</span>`, 120, 60)}
    ${PER('abuela', 90, 420, 340, { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }, -3)}
    ${nube(70, 300, 470, '“¡ay, no! ¿me quieres matar o qué?” 😱', 'izq', '#fff', 40, -3)}
    ${PER('monita', 600, 460, 380, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] })}
    ${nube(560, 330, 460, 'nadie se va por hacerlo, abue… solo dejas todo en orden', 'der', AM, 36, 3)}
    ${D('estrella', 480, 820, 1, '#fff')}${D('flor', 980, 900, 1, ROSA)}
    ${dato('Hacer testamento <b>no tiene que ver con la edad ni con la salud</b>: es dejar claro qué quieres para tu familia. En Sonora, cada septiembre hay descuentos en el Mes del Testamento.', 104)}
    ${fin()}</div>`,
  oferta: () => oferta(VERDE, 'Hablarlo en familia es más fácil <span class="is" style="color:${VINO}">con alguien que lo explique.</span>', 'abuela', { cara: 'sonrie' }) },

'04-se-esta-amiga': {
  meme: () => `<div class="p" style="background:${ROSA}">${tags('ETIQUETA A TU AMIGA', 'ACOMPAÑAMIENTO')}
    ${titulo(`Ten una amiga que diga <span class="is" style="color:#fff">“vamos a preguntar”</span> y no “ay, mejor no te metas”.`, 120, 56)}
    ${caja(52, 400, 470, 560, '#E8E4F0', `<div class="ab br" style="left:0;right:0;top:16px;text-align:center;font-size:32px;color:#8A7FA8">NO ESTA AMIGA 🙅‍♀️</div><div class="ab g" style="left:20px;right:20px;top:66px;text-align:center;font-size:36px;color:${T}">“déjalo así, luego se arregla solo”</div>${PER('tia', 140, 180, 220, { cara: 'harta', izq: 'cruzado', der: 'cruzado' })}`, -1.5)}
    ${caja(556, 400, 470, 560, AM, `<div class="ab br" style="left:0;right:0;top:16px;text-align:center;font-size:32px;color:${T}">ESTA AMIGA 💅</div><div class="ab g" style="left:20px;right:20px;top:66px;text-align:center;font-size:36px;color:${T}">“¿y si le preguntamos a una abogada? yo te acompaño”</div>${PER('ana', 60, 200, 200, { cara: 'feliz', izq: 'abajo', der: 'mano' })}${PER('vale', 230, 210, 190, { cara: 'sonrie', izq: 'mano', der: 'abajo' })}`, 1.5)}
    ${dato('Acompañar a alguien a informarse <b>no es meterse en su vida</b>: es ayudarle a decidir con calma. Puedes estar con ella en la videollamada si lo pide.', 104)}
    ${fin()}</div>`,
  oferta: () => oferta(ROSA, 'Ven con tu amiga, tu mamá o quien quieras. <span class="is" style="color:#fff">Acompañada se piensa mejor.</span>', 'ana') },

'05-consejos-de-la-tia': {
  meme: () => `<div class="p" style="background:${AZUL}">${tags('MEME LEGAL', 'TODAS LAS ÁREAS')}
    ${titulo(`La tía cuando le cuentas <span class="is" style="color:#fff">tu problema legal:</span>`, 120, 62)}
    ${PER('tia', 70, 420, 330, { cara: 'orgullo', izq: 'cintura', der: 'senala', fx: ['chispas'] })}
    ${nube(60, 300, 520, '“yo de esto sé, a mi comadre le pasó IGUALITO” 🗣️', 'izq', '#fff', 38, -2)}
    ${PER('monita', 620, 470, 360, { cara: 'ceja', izq: 'cintura', der: 'barbilla' })}
    ${nube(600, 330, 420, 'ajá… ¿y la comadre vive en tu misma situación? ☕', 'der', AM, 36, 3)}
    ${D('pregunta', 500, 600, 1.2, T)}${D('estrella', 980, 900, 1, '#fff')}
    ${dato('<b>Cada caso es distinto</b>: depende del estado, de las fechas, de los documentos y de lo que se pueda probar. Lo que le funcionó a la comadre puede no aplicarte.', 104)}
    ${cta('etiqueta a la tía que sabe de todo 👀', 330, '#fff', 60)}
    ${fin()}</div>`,
  oferta: () => oferta(AZUL, 'Tu caso es único. <span class="is" style="color:#fff">Merece una respuesta para ti.</span>', 'tia', { cara: 'sonrie' }) },

'06-afuera-del-juzgado': {
  meme: () => `<div class="p" style="background:${CORAL}">${tags('ACOMPAÑAMIENTO', 'PENAL · CIVIL · FAMILIAR')}
    ${titulo(`Esperando afuera del juzgado <span class="is" style="color:#fff">con el corazón en la mano:</span>`, 120, 58)}
    <svg class="ab" style="left:0;top:330px;z-index:1" width="${W}" height="700" viewBox="0 0 1080 700"><g filter="url(#lapiz)"><rect x="620" y="40" width="400" height="520" fill="#F4E3D0" stroke="${T}" stroke-width="5"/><path d="M600 40 L820 -40 L1040 40 Z" fill="#E8C9A8" stroke="${T}" stroke-width="5"/>${[660, 760, 860, 960].map(x => `<rect x="${x}" y="90" width="40" height="420" fill="#fff" stroke="${T}" stroke-width="4"/>`).join('')}<text x="820" y="22" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="34" fill="${T}">JUZGADO</text><rect x="20" y="300" width="580" height="34" rx="10" fill="#8B5E3C" stroke="${T}" stroke-width="5"/><rect x="60" y="334" width="22" height="160" fill="#6E4A32" stroke="${T}" stroke-width="3"/><rect x="540" y="334" width="22" height="160" fill="#6E4A32" stroke="${T}" stroke-width="3"/></g></svg>
    ${PER('ana', 110, 470, 260, { cara: 'preocupa', izq: 'carpeta', der: 'mejilla', fx: ['sudor'] })}
    ${PER('monita', 340, 450, 290, { cara: 'tierna', izq: 'abrazo', der: 'pulgar', fx: ['corazones'] })}
    ${nube(80, 330, 520, 'respira. aquí estoy: entramos y te explico todo paso a paso', 'izq', '#fff', 36, -2)}
    ${dato('Para una audiencia: <b>llega con tiempo, lleva tu identificación y tus documentos</b>. Pregunta antes qué va a pasar: saberlo baja muchísimo los nervios.', 104)}
    ${fin()}</div>`,
  oferta: () => oferta(CORAL, 'No tienes que entrar a ciegas. <span class="is" style="color:#fff">Te explicamos cada paso.</span>', 'ana') },
};

// láminas de oferta genéricas por color (para emparejar con los memes de v16–v19)
const GENERICAS = {
  'oferta-rosa': [ROSA, '¿Te identificaste? <span class="is" style="color:#fff">Platícalo con una abogada.</span>', 'vale'],
  'oferta-azul': [AZUL, '¿Te pasó algo así? <span class="is" style="color:#fff">Lo revisamos contigo.</span>', 'ana'],
  'oferta-verde': [VERDE, 'Mejor preguntar a tiempo <span class="is" style="color:${VINO}">que arreglar a destiempo.</span>', 'abuela'],
  'oferta-amarillo': [AMAR, 'Tu duda merece <span class="is" style="color:${VINO}">una respuesta clara.</span>', 'mama'],
  'oferta-lila': [LILA, 'Un paso a la vez. <span class="is" style="color:#fff">El primero, aquí.</span>', 'vale'],
  'oferta-coral': [CORAL, 'Antes de firmar, <span class="is" style="color:#fff">pregúntanos.</span>', 'tia'],
};

module.exports = { oferta, PER, nube, caja, per, AZUL, VERDE, LILA, CORAL, AMAR };
if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true }); require('fs').mkdirSync(OUT + 'ofertas-para-memes-anteriores', { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const shot = async (html, path) => { await p.setContent(`<html><head>${css}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250); await p.screenshot({ path }); };
  for (const [n, { meme, oferta: of }] of Object.entries(PIEZAS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    await shot(meme(), `${OUT}${n}-1.png`); await shot(of().replace(/\$\{VINO\}/g, VINO), `${OUT}${n}-2-oferta.png`); console.log(n);
  }
  if (!process.argv[2]) for (const [n, [bg, g, pp]] of Object.entries(GENERICAS)) { await shot(oferta(bg, g.replace(/\$\{VINO\}/g, VINO), pp), `${OUT}ofertas-para-memes-anteriores/${n}.png`); console.log(n); }
  await b.close();
})();
