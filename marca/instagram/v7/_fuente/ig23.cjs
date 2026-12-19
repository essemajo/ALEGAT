// v23 — Más memes de la monita: 2 penal, 2 civil, 2 familiar. Cada uno con su lámina 2 de $199.
// Ciclo de colores del feed (después del #24 amarillo): lila, azul, coral, verde, rosa, amarillo.
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const { oferta, PER, nube, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const OUT = '/home/user/alegato/marca/instagram/v23/';
const papa = { peinado: 'corto', pelo: '#2A1F1A', piel: '#C9906A', ropa: 'camisa', saco: '#4F7FC9', barba: '#3A2C24', rubor: .3 };
const hijo = { peinado: 'corto', pelo: '#1E1A18', piel: '#D19A74', sueter: true, saco: '#5E6B7A', rubor: .3 };
const P = (o, x, y, w, c = {}, r = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic({ ...o, ...c })}</div>`;
const chk = (y, txt, x = 70, w = 620, fs = 37, ic = '✔', c = '#1E8A4C') => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;font-size:${fs}px;color:${T};z-index:5;display:flex;gap:14px;align-items:flex-start"><span style="flex:none;width:46px;height:46px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-flex;align-items:center;justify-content:center;color:${c};font-size:36px">${ic}</span><span>${t = txt}</span></div>`;
let t;

const PIEZAS = {
// ───── FAMILIAR
'01-no-tiene-trabajo-pero': {
  a: () => `<div class="p" style="background:${LILA}">${tags('MEME LEGAL', 'PENSIÓN')}
    ${titulo(`Tu ex: “no tengo trabajo, no puedo dar pensión”. <span class="is" style="color:#fff">También tu ex:</span>`, 120, 54)}
    <div class="ab" style="left:70px;top:330px;width:420px;height:640px;z-index:3;background:#1E1A18;border:6px solid ${T};border-radius:44px;box-shadow:8px 8px 0 ${T};transform:rotate(-3deg);overflow:hidden">
      <div style="position:absolute;inset:14px;border-radius:32px;overflow:hidden;background:linear-gradient(#7FD3F7 0 55%,#F6D38B 55%)">
        <div style="position:absolute;left:14px;right:14px;top:14px;display:flex;gap:6px">${[1,1,0].map(v => `<div style="flex:1;height:5px;border-radius:3px;background:#fff;opacity:${v ? 1 : .5}"></div>`).join('')}</div>
        <div style="position:absolute;left:18px;top:32px;font:700 22px Inter;color:#fff">tu_ex · 2 h</div>
        <svg style="position:absolute;left:250px;top:70px" width="100" height="100"><circle cx="50" cy="50" r="38" fill="#FFE14D" stroke="${T}" stroke-width="5"/></svg>
        <div style="position:absolute;left:60px;top:200px;width:260px;height:364px">${lic({ ...papa, cara: 'risa', izq: 'arriba', der: 'cel', fx: ['chispas'] })}</div>
        <div class="g" style="position:absolute;left:20px;right:20px;bottom:24px;background:#fff;border-radius:14px;padding:6px 12px;font-size:30px;color:${T};text-align:center">🏝️ disfrutando la vida 😎🍹</div>
      </div></div>
    ${PER('monita', 600, 430, 360, { cara: 'sospecha', izq: 'cintura', der: 'lupa' })}
    ${nube(560, 300, 470, 'captura. fecha. guardado. 📸', 'der', AM, 40, 3)}
    ${dato('Lo que publica en redes (viajes, compras, fiestas) <b>puede ayudar a mostrar su nivel de vida</b> real. Guarda capturas con fecha. La pensión se fija con lo que gana o puede ganar, no solo con lo que “declara”.', 104)}
    ${cta('¿te suena? 👀', 340, '#fff', 60)}
    ${fin()}</div>`,
  b: () => oferta(LILA, `Sus hijos no se van <span class="is" style="color:#fff">de vacaciones del hambre.</span>`, 'mama', { cara: 'sonrie' }) },

// ───── PENAL
'02-citatorio-quieres-vs-debes': {
  a: () => `<div class="p" style="background:${AZUL}">${tags('MEME LEGAL', 'PENAL')}
    ${titulo(`Te llega un citatorio del Ministerio Público. <span class="is" style="color:#fff">Lo que quieres hacer vs. lo que debes hacer:</span>`, 120, 50)}
    ${caja(56, 340, 470, 600, '#E8E4F0', `<div class="ab br" style="left:0;right:0;top:16px;text-align:center;font-size:34px;color:#8A7FA8">LO QUE QUIERES 🙈</div>
      <div class="ab g" style="left:24px;right:20px;top:76px;font-size:34px;line-height:1.3;color:${T}">❌ esconderlo en un cajón<br>❌ ir solo a “explicar todo”<br>❌ firmar lo que te pongan<br>❌ preguntarle a tu primo</div>
      ${P(hijo, 150, 360, 170, { cara: 'shock', izq: 'mejilla', der: 'papel', fx: ['sudor'] })}`, -1.5)}
    ${caja(556, 340, 470, 600, AM, `<div class="ab br" style="left:0;right:0;top:16px;text-align:center;font-size:34px;color:${T}">LO QUE DEBES ✅</div>
      <div class="ab g" style="left:24px;right:20px;top:76px;font-size:31px;line-height:1.25;color:${T}">✔ leer en qué calidad te citan<br>✔ anotar fecha, hora y lugar<br>✔ hablar antes con una abogada<br>✔ ir acompañado de ella</div>
      ${PER('monita', 160, 390, 150, { cara: 'feliz', izq: 'cintura', der: 'pulgar', fx: ['chispas'] })}`, 1.5)}
    ${dato('El citatorio dice si vas como <b>testigo, víctima o persona imputada</b>. Tienes derecho a <b>guardar silencio</b> y a una <b>defensa adecuada</b> (Constitución, art. 20, apartado B). No firmes lo que no entiendas.', 104)}
    ${fin()}</div>`,
  b: () => oferta(AZUL, `Antes de ir a declarar, <span class="is" style="color:#fff">platícalo con nosotros.</span>`, 'ana') },

// ───── CIVIL
'03-le-preste-a-mi-compa': {
  a: () => `<div class="p" style="background:${CORAL}">${tags('MEME LEGAL', 'CIVIL')}
    ${titulo(`Prestar dinero <span class="is" style="color:#fff">“de palabra”:</span>`, 120, 70)}
    ${caja(56, 260, 470, 560, '#fff', `<div class="ab br" style="left:20px;top:14px;font-size:32px;color:${T}">EL DÍA DEL PRÉSTAMO 🤝</div>${PER('vale', 40, 190, 190, { cara: 'feliz', izq: 'abajo', der: 'mano' })}${PER('tia', 230, 190, 190, { cara: 'feliz', izq: 'mano', der: 'pulgar' })}`, -1.5)}
    ${caja(556, 260, 470, 560, '#E8E4F0', `<div class="ab br" style="left:20px;top:14px;font-size:32px;color:${T}">3 MESES DESPUÉS 🦗</div>
      <div class="ab" style="left:24px;right:24px;top:80px;background:#fff;border:4px solid ${T};border-radius:20px;padding:10px 14px;font:500 27px/1.35 Inter;color:${T}">¿y lo de mi dinero? 🙏<div style="font-size:19px;color:#4FA3E0;text-align:right">Visto ✓✓</div></div>
      ${PER('vale', 130, 250, 210, { cara: 'harta', izq: 'cruzado', der: 'cruzado' })}`, 1.5)}
    ${nube(80, 700, 420, '“el viernes te pago, palabra” 🤞', 'izq', AM, 32, -3)}
    ${PER('monita', 800, 840, 180, { cara: 'ceja', izq: 'cintura', der: 'papel' }, 0, 6)}
    ${nube(520, 870, 270, '¿y el pagaré? 📝', 'der', '#fff', 36, 2)}
    ${dato('Pide un <b>pagaré o un recibo firmado</b> con fecha, monto y fecha de pago. Si no lo hiciste, <b>las transferencias y los mensajes también pueden servir de prueba</b>: no los borres.', 104)}
    ${fin()}</div>`,
  b: () => oferta(CORAL, `La amistad se cuida <span class="is" style="color:#fff">también por escrito.</span>`, 'vale') },

// ───── FAMILIAR
'04-ese-nino-no-es-mio': {
  a: () => `<div class="p" style="background:${VERDE}">${tags('MEME LEGAL', 'FAMILIAR')}
    ${titulo(`Cuando dice <span class="is" style="color:${VINO}">“ese niño no es mío”</span> para no pagar pensión:`, 120, 58)}
    ${PER('mama', 70, 430, 290, { cara: 'harta', izq: 'cintura', der: 'abajo' })}
    ${PER('bebe', 330, 640, 170, { cara: 'feliz', izq: 'palma', der: 'palma' })}
    ${nube(60, 310, 480, '“qué casualidad, tiene tu misma nariz” 🙄', 'izq', '#fff', 34, -2)}
    ${PER('monita', 640, 430, 340, { cara: 'guino', izq: 'cintura', der: 'pulgar', fx: ['chispas'] })}
    ${boom(830, 360, 90, AM, '🧬 ADN', 34, 8)}
    ${nube(300, 930, 380, 'la ciencia no opina, confirma 😌', 'der', '#fff', 32, 2)}
    ${dato('Se puede pedir <b>prueba de ADN en un juicio de paternidad</b>. Si la otra persona se niega a hacérsela, el juez puede <b>presumir que sí es el padre</b> (criterio de la Suprema Corte).', 104)}
    ${fin()}</div>`,
  b: () => oferta(VERDE, `Tu hijo tiene derecho <span class="is" style="color:${VINO}">a su apellido y a su pensión.</span>`, 'bebe') },

// ───── PENAL
'05-starter-pack-estafas': {
  a: () => { const msj = (x, y, t, r, bg = '#fff') => `<div class="ab" style="left:${x}px;top:${y}px;width:450px;z-index:4;background:${bg};border:4px solid ${T};border-radius:22px 22px 22px 6px;box-shadow:6px 6px 0 ${T};padding:12px 18px;font:500 28px/1.3 Inter;color:${T};transform:rotate(${r}deg)">${t}</div>`;
    return `<div class="p" style="background:${ROSA}">${tags('STARTER PACK', 'PENAL')}
    ${titulo(`Starter pack de <span class="is" style="color:#fff">mensajes de estafa</span> que ya debes reconocer:`, 120, 56)}
    ${msj(56, 330, 'Ma, cambié de número 😊 guárdalo. ¿me depositas? urge 🙏', -2)}
    ${msj(570, 330, '🎉 ¡Ganaste un premio! Deposita $500 para liberarlo', 2, AM)}
    ${msj(56, 530, 'Tu paquete no pudo entregarse 📦 da clic aquí: bit.ly/…', 1.5, AM)}
    ${msj(570, 530, 'Le hablamos del banco. Para cancelar el cargo, díganos su NIP 🔢', -1.5)}
    ${msj(56, 730, 'Soy el licenciado. Para liberar a su hijo, deposite ya 🚔', -1, '#FFE3EE')}
    ${PER('monita', 640, 700, 260, { cara: 'shock', izq: 'cintura', der: 'alto', fx: ['enojo'] })}
    ${boom(920, 760, 70, AM, '¡NO!', 34, 10)}
    ${dato('Nadie de verdad te pide <b>NIP, códigos ni depósitos urgentes</b> por mensaje. Si ya pagaste: <b>llama a tu banco de inmediato</b>, guarda capturas y comprobantes y <b>denuncia ante la Fiscalía</b>.', 104)}
    ${cta('mándaselo a tu mamá 💗', 300, '#fff', 560)}
    ${fin()}</div>`; },
  b: () => oferta(ROSA, `¿Ya te estafaron? <span class="is" style="color:#fff">No te quedes con la pena: pregúntanos.</span>`, 'abuela', { cara: 'sonrie' }) },

// ───── CIVIL
'06-terreno-confia-en-mi': {
  a: () => `<div class="p" style="background:${AMAR}">${tags('ANTES DE COMPRAR', 'CIVIL')}
    ${titulo(`El terreno de <span class="is" style="color:${VINO}">“confía en mí, luego te paso los papeles”:</span>`, 120, 56)}
    ${chk(320, 'escritura a nombre de quien te vende', 70, 600)}
    ${chk(420, 'certificado de libertad de gravámenes (que no tenga deudas ni embargos)', 70, 600)}
    ${chk(560, 'predial y agua al corriente', 70, 600)}
    ${chk(650, 'INE del dueño real (no del “encargado”)', 70, 600)}
    ${chk(750, 'firma ante notario, no en una hoja suelta', 70, 600)}
    ${P(papa, 720, 330, 240, { cara: 'enamora', izq: 'abajo', der: 'portafolio' })}
    ${nube(690, 260, 340, '“¡está bien baratito!” 😍', 'der', '#fff', 32, 3)}
    ${PER('monita', 760, 680, 230, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }, 0, 6)}
    ${dato('Pide un <b>certificado de libertad de gravámenes</b> al Registro Público de la Propiedad antes de dar un peso. La compraventa de un inmueble normalmente se formaliza <b>ante notario</b>.', 104)}
    ${fin()}</div>`,
  b: () => oferta(AMAR, `Revisa antes de pagar. <span class="is" style="color:${VINO}">Te ayudamos a leer los papeles.</span>`, 'tia', { cara: 'sonrie' }) },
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
