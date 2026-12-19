// v24 — 20 memes de la monita (7 familiar, 7 civil, 6 penal) + su lámina 2 de $199.
// Ciclo de colores del feed (después del #30 amarillo): lila, azul, coral, verde, rosa, amarillo…
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, tags, D, boom, confeti, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const { oferta, nube, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const { P: FAM } = require('./familia.cjs');
const OUT = '/home/user/alegato/marca/instagram/v24/';
const BLANCO = '#fff', ROSITA = '#FFE3EE', LILITA = '#E8E4F0', MENTA = '#E3F4EA';
const PJ = {
  papa: { peinado: 'corto', pelo: '#2A1F1A', piel: '#C9906A', ropa: 'camisa', saco: '#4F7FC9', barba: '#3A2C24', rubor: .3 },
  hijo: { peinado: 'corto', pelo: '#1E1A18', piel: '#D19A74', sueter: true, saco: '#5E6B7A', rubor: .3 },
  senora: { peinado: 'cola', pelo: '#1E1A18', piel: '#B98966', ropa: 'blusa', saco: '#3D8B6E', rubor: .4, arrugas: true },
  abuelo: { peinado: 'corto', pelo: '#BDB6AE', piel: '#B98966', ropa: 'camisa', saco: '#9A7B5A', barba: '#CFC8C0', arrugas: true, rubor: .3 },
  vecino: { peinado: 'corto', pelo: '#3A2A20', piel: '#D9A07E', ropa: 'camisa', saco: '#C0504D', rubor: .3 },
};
const spec = (k) => k === 'monita' ? {} : PJ[k] ?? FAM[k].o;
// personaje: [clave, x, y, ancho, {cara, brazos…}, rotación]
const ch = ([k, x, y, w, c = {}, r = 0, z = 3]) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${r}deg)">${lic({ ...spec(k), ...c })}</div>`;
const chs = (l = []) => l.map(ch).join('');
const bubs = (l = []) => l.map((b) => nube(...b)).join('');
const base = (m, body) => `<div class="p" style="background:${m.bg}">${tags(m.tag, m.area)}${titulo(m.title, 120, m.fs || 58, T)}${body}${chs(m.chars)}${bubs(m.bubbles)}${m.extra || ''}${dato(m.dato, 104, m.datoT)}${m.cta ? cta(m.cta, m.ctaB || 330, m.ctaBg || BLANCO, m.ctaR || 60) : ''}${fin()}</div>`;
const tache = (t) => `<span style="text-decoration:line-through;text-decoration-color:#FF3B3B;text-decoration-thickness:5px">${t}</span>`;

// ───── plantillas
const VS = (m) => base(m, [m.L, m.R].map((s, i) => caja(i ? 556 : 56, m.top || 330, 470, m.h || 600, s.bg, `<div class="ab br" style="left:0;right:0;top:16px;text-align:center;font-size:32px;color:${s.hc || T}">${s.h}</div><div class="ab g" style="left:22px;right:18px;top:72px;font-size:${s.fs || 33}px;line-height:1.25;color:${T}">${s.txt || ''}</div>${s.c ? ch(s.c) : ''}`, i ? 1.5 : -1.5)).join(''));
const CHECK = (m) => base(m, m.items.map((t, i) => `<div class="ab g" style="left:70px;top:${(m.top || 320) + i * (m.gap || 105)}px;width:${m.w || 600}px;font-size:${m.ifs || 36}px;color:${T};z-index:5;display:flex;gap:14px;align-items:flex-start"><span style="flex:none;width:46px;height:46px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-flex;align-items:center;justify-content:center;color:${m.icC || '#1E8A4C'};font-size:${m.icFs || 34}px">${m.ic ? m.ic[i] ?? m.ic : '✔'}</span><span>${t}</span></div>`).join(''));
const STEPS = (m) => base(m, m.steps.map((t, i) => caja(56, (m.top || 310) + i * (m.gap || 150), m.w || 640, (m.gap || 150) - 22, i % 2 ? AM : BLANCO, `<div class="ab br" style="left:18px;top:${((m.gap || 150) - 22) / 2 - 40}px;font-size:66px;color:${VINO}">${i + 1}</div><div class="ab g" style="left:84px;right:16px;top:0;bottom:0;display:flex;align-items:center;font-size:${m.sfs || 33}px;line-height:1.15;color:${T}"><span>${t}</span></div>`, i % 2 ? 1 : -1)).join(''));
const MITOS = (m) => base(m, m.mitos.map(([mal, bien], i) => caja(56, (m.top || 300) + i * (m.gap || 215), m.w || 700, (m.gap || 215) - 25, [BLANCO, AM, ROSITA][i % 3], `<div class="ab g" style="left:22px;top:14px;right:18px;font-size:34px;color:${T}">${tache(mal)}</div><div class="ab g" style="left:22px;top:78px;right:18px;font-size:33px;line-height:1.15;color:${T}">✔ ${bien}</div>`)).join(''));
const CHAT = (m) => base(m, caja(56, m.top || 290, m.cw || 620, m.chh || 600, m.chatBg || '#E9F5EE', `<div class="ab" style="left:0;right:0;top:0;height:64px;background:${m.headBg || '#3D8B6E'};display:flex;align-items:center;gap:12px;padding:0 18px;font:700 26px Inter;color:#fff">${m.who}</div>` +
  m.msgs.map(([yo, t, h], i) => `<div class="ab" style="${yo ? 'right' : 'left'}:20px;top:${84 + i * (m.mgap || 112)}px;max-width:470px;background:${yo ? '#D9FDD3' : '#fff'};border:3px solid ${T};border-radius:${yo ? '20px 20px 6px 20px' : '20px 20px 20px 6px'};padding:8px 14px;font:500 26px/1.3 Inter;color:${T}">${t}<div style="font-size:17px;color:#8A817B;text-align:right">${h || ''}</div></div>`).join(''), -1));
const GRID = (m) => base(m, m.cards.map(([ic, t, sub, bg], i) => caja(56 + (i % (m.cols || 3)) * (m.cw || 334), (m.top || 310) + Math.floor(i / (m.cols || 3)) * (m.rh || 235), (m.cw || 334) - 34, (m.rh || 235) - 30, bg || [BLANCO, ROSITA, AM, MENTA][i % 4], `<div class="ab" style="left:16px;top:10px;font-size:46px">${ic}</div><div class="ab br" style="left:16px;right:10px;top:72px;font-size:${m.tfs || 30}px;color:${T}">${t}</div><div class="ab g" style="left:16px;right:10px;top:${m.subTop || 112}px;font-size:${m.sfs || 28}px;line-height:1.1;color:${VINO}">${sub}</div>`, (i % 2 ? 1 : -1))).join(''));
const SCENE = (m) => base(m, m.body || '');

const it = (s, c) => `<span class="is" style="color:${c || '#fff'}">${s}</span>`;
const PIEZAS = {
// 1 ─ FAMILIAR · lila · acompañamiento
'01-te-voy-a-quitar-a-los-ninos': { t: SCENE, m: { bg: LILA, tag: 'ACOMPAÑAMIENTO', area: 'FAMILIAR', title: `Cuando te amenaza con <br>${it('“te voy a quitar a los niños”')}:`, fs: 60,
  chars: [['papa', 80, 470, 280, { cara: 'enojada', izq: 'senala', der: 'cintura', fx: ['enojo'] }], ['vale', 390, 520, 230, { cara: 'preocupa', izq: 'mejilla', der: 'abajo' }], ['monita', 680, 450, 330, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }]],
  bubbles: [[60, 320, 420, '“y no los vas a volver a ver” 😠', 'izq', BLANCO, 34, -3], [600, 300, 440, 'decirlo no lo hace realidad. respira 🤍', 'der', AM, 34, 3]],
  dato: 'Nadie te puede quitar a tus hijos <b>solo por decirlo</b>. La guarda y custodia la decide un juez pensando en el <b>interés superior de los niños</b>. Guarda esos mensajes: las amenazas también cuentan.', datoT: '🤍 lo que sí debes saber:' },
  o: [LILA, `Las amenazas asustan. ${it('La información tranquiliza.')}`, 'vale'] },

// 2 ─ CIVIL · azul
'02-ser-aval': { t: VS, m: { bg: AZUL, tag: 'MEME LEGAL', area: 'CIVIL', title: `Cuando te piden ser aval: ${it('lo que te dicen vs. lo que firmas')}`, fs: 54,
  L: { h: 'LO QUE TE DICEN 🥺', bg: BLANCO, txt: '“es pura formalidad”<br>“nomás pon tu firmita”<br>“yo siempre pago”', c: ['tia', 140, 300, 200, { cara: 'tierna', izq: 'mano', der: 'pluma' }] },
  R: { h: 'LO QUE FIRMAS 📜', bg: AM, txt: 'si no paga… <b>pagas tú</b><br>con tus bienes<br>y te pueden demandar', c: ['monita', 140, 300, 200, { cara: 'shock', izq: 'cintura', der: 'papel', fx: ['sudor'] }] },
  dato: 'Ser aval u <b>obligado solidario</b> significa que respondes por la deuda si la otra persona no paga. <b>Lee qué firmas</b> y piénsalo como si la deuda fuera tuya.', cta: 'etiqueta a tu compa del “nomás firma” 😅', ctaB: 300 },
  o: [AZUL, `Antes de firmar por alguien, ${it('pregúntanos.')}`, 'tia', { cara: 'sonrie' }] },

// 3 ─ PENAL · coral
'03-si-te-detienen': { t: STEPS, m: { bg: CORAL, tag: 'GUÁRDALO', area: 'PENAL', title: `Si te detienen, ${it('tus derechos en 4 frases:')}`, fs: 64,
  steps: ['“¿Por qué me detienen?” — tienes derecho a saberlo', '“Quiero guardar silencio” — y no se usa en tu contra', '“Quiero a mi abogada” — desde el primer momento', '“Quiero avisarle a mi familia” — dónde estás'],
  chars: [['monita', 730, 430, 300, { cara: 'orgullo', izq: 'cintura', der: 'megafono', fx: ['chispas'] }]],
  dato: 'Constitución, art. 20, apartado B: a que te informen los hechos y tus derechos, a <b>guardar silencio</b> y a una <b>defensa adecuada</b>. Una confesión sin abogado no tiene valor.' },
  o: [CORAL, `Ten a la mano a quién llamar. ${it('Guárdanos.')}`, 'ana'] },

// 4 ─ FAMILIAR · verde · ternura
'04-registrar-al-bebe': { t: SCENE, m: { bg: VERDE, tag: 'TERNURITA', area: 'FAMILIAR', title: `Registrar a tu bebé ${it('es gratis', VINO)} (y es su primer derecho):`, fs: 60,
  chars: [['mama', 90, 450, 290, { cara: 'enamora', izq: 'abajo', der: 'papel' }], ['bebe', 360, 650, 170, { cara: 'feliz', izq: 'palma', der: 'palma' }], ['monita', 660, 450, 330, { cara: 'feliz', izq: 'cintura', der: 'saluda', fx: ['corazones'] }]],
  bubbles: [[60, 320, 440, '“¿y cuánto me va a costar?” 😟', 'izq', BLANCO, 34, -2], [600, 300, 440, 'el registro y tu primera acta: gratis 💚', 'der', AM, 34, 3]],
  extra: `${D('estrella', 540, 520, 1, BLANCO)}${D('corazon', 980, 420, 1, ROSA)}`,
  dato: 'Toda persona tiene derecho a la identidad y a ser registrada al nacer, y la <b>primera copia certificada del acta de nacimiento es gratuita</b> (Constitución, art. 4).' },
  o: [VERDE, `Desde el primer día, ${it('sus derechos importan.', VINO)}`, 'bebe'] },

// 5 ─ CIVIL · rosa
'05-deposito-de-renta': { t: CHECK, m: { bg: ROSA, tag: 'ANTES DE MUDARTE', area: 'CIVIL', title: `Para que sí te regresen ${it('el depósito de la renta:')}`, fs: 60,
  items: ['fotos y video del depa <b>al entrar</b> (con fecha)', 'contrato firmado y tu copia', 'recibos de cada pago o transferencias', 'fotos y video <b>al salir</b>, ya limpio', 'entrega de llaves por escrito'],
  chars: [['monita', 730, 430, 290, { cara: 'guino', izq: 'cintura', der: 'cel', fx: ['chispas'] }]],
  bubbles: [[700, 300, 340, 'clic, clic, clic 📸', 'der', BLANCO, 36, 3]],
  dato: 'El depósito sirve para cubrir daños o adeudos, <b>no el desgaste normal</b> por uso. Si no te lo regresan sin razón, con tus fotos y recibos se puede reclamar.' },
  o: [ROSA, `Tu depósito es tu dinero. ${it('Lo revisamos contigo.')}`, 'vale'] },

// 6 ─ PENAL · amarillo · acompañamiento
'06-ley-olimpia': { t: SCENE, m: { bg: AMAR, tag: 'ACOMPAÑAMIENTO', area: 'PENAL', title: `Si compartieron tus fotos íntimas ${it('sin tu permiso', VINO)}:`, fs: 60,
  body: caja(56, 320, 560, 470, BLANCO, `<div class="ab g" style="left:24px;right:20px;top:20px;font-size:36px;line-height:1.3;color:${T}">✔ no es tu culpa<br>✔ no borres nada: haz capturas<br>✔ guarda ligas, fechas y quién lo subió<br>✔ repórtalo en la red social<br>✔ denuncia ante la Fiscalía</div>`, -1),
  chars: [['ana', 660, 470, 210, { cara: 'tierna', izq: 'abajo', der: 'mejilla' }], ['monita', 800, 440, 240, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }]],
  bubbles: [[640, 300, 400, 'la vergüenza no es tuya. es de quien lo hizo.', 'der', BLANCO, 32, 3]],
  dato: 'Difundir imágenes íntimas sin consentimiento <b>es delito</b> (la llamada Ley Olimpia; Código Penal Federal, art. 199 Octies, y los códigos estatales). Si estás en peligro, llama al 911.', datoT: '🤍 lo que sí debes saber:' },
  o: [AMAR, `Aquí estamos. ${it('Te acompañamos paso a paso.', VINO)}`, 'ana'] },

// 7 ─ FAMILIAR · lila
'07-antes-del-acepto': { t: VS, m: { bg: LILA, tag: 'ANTES DEL “ACEPTO”', area: 'FAMILIAR', title: `Antes de casarte, ${it('elijan cómo se reparten las cosas:')}`, fs: 56,
  L: { h: 'SOCIEDAD CONYUGAL 💞', bg: BLANCO, txt: 'lo que compren durante el matrimonio <b>es de los dos</b><br>(salvo lo que la ley o su contrato excluya)', c: ['vale', 50, 300, 180, { cara: 'enamora', izq: 'abajo', der: 'corazon' }] },
  R: { h: 'SEPARACIÓN DE BIENES 🧾', bg: AM, txt: 'cada quien conserva <b>lo suyo</b>: lo que compra a su nombre es suyo', c: ['papa', 230, 300, 180, { cara: 'sonrie', izq: 'abajo', der: 'portafolio' }] },
  chars: [['monita', 420, 820, 200, { cara: 'guino', izq: 'cintura', der: 'pluma' }, 0, 6]],
  dato: 'El <b>régimen de bienes</b> se elige al casarse y cambia mucho las cosas si hay divorcio o herencia. Ninguno es “mejor”: es lo que les funcione a los dos, <b>por escrito</b>.' },
  o: [LILA, `El amor no se negocia, ${it('los papeles sí.')}`, 'vale'] },

// 8 ─ CIVIL · azul
'08-carro-usado': { t: CHECK, m: { bg: AZUL, tag: 'ANTES DE COMPRAR', area: 'CIVIL', title: `Vas a comprar un carro usado. ${it('Revisa esto antes de pagar:')}`, fs: 56,
  items: ['que no tenga reporte de robo en <b>REPUVE</b> (es gratis)', 'factura original y endosos completos', 'que el número de serie coincida', 'tenencias o refrendos sin adeudo', 'INE del dueño que sale en la factura'],
  chars: [['papa', 720, 400, 240, { cara: 'enamora', izq: 'abajo', der: 'cel' }], ['monita', 790, 700, 200, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }, 0, 6]],
  bubbles: [[680, 280, 360, '“¡está bien bonito y baratito!” 😍', 'der', BLANCO, 30, 3]],
  dato: 'En el <b>Registro Público Vehicular (REPUVE)</b> puedes consultar gratis con el número de serie si un carro tiene reporte de robo. Si es “muy barato”, revisa el doble.' },
  o: [AZUL, `Que tu carro nuevo ${it('no te traiga problemas viejos.')}`, 'tia', { cara: 'sonrie' }] },

// 9 ─ PENAL · coral
'09-tenemos-a-tu-hijo': { t: CHAT, m: { bg: CORAL, tag: 'EXTORSIÓN', area: 'PENAL', title: `La llamada que ${it('nadie quiere recibir:')}`, fs: 64, who: '📞 Número desconocido', headBg: '#B5403F', chatBg: '#FFF1EC',
  msgs: [[0, '“Tenemos a tu hijo. No cuelgues.”', '2:14 p.m.'], [0, '“Si llamas a la policía, ya sabes…”', '2:15 p.m.'], [0, '“Deposita ya y no te pasa nada”', '2:16 p.m.'], [1, '(cuelga, respira y le marca a su hijo)', '2:17 p.m.']],
  chars: [['monita', 720, 470, 290, { cara: 'orgullo', izq: 'cintura', der: 'alto', fx: ['chispas'] }]],
  bubbles: [[700, 300, 340, 'cuelga. verifica. denuncia.', 'der', AM, 36, 3]],
  dato: 'Casi siempre es un engaño para asustarte. <b>Cuelga y comunícate con tu familiar</b> por otro medio. Denuncia al <b>089</b> (anónimo) o al 911. No des datos ni deposites.' },
  o: [CORAL, `Si ya pasó, no te culpes. ${it('Te orientamos.')}`, 'abuela', { cara: 'sonrie' }] },

// 10 ─ FAMILIAR · verde
'10-union-libre': { t: MITOS, m: { bg: VERDE, tag: 'MITOS', area: 'FAMILIAR', title: `Unión libre: ${it('lo que crees vs. lo que puede ser', VINO)}`, fs: 58,
  mitos: [['“sin papeles no tengo ningún derecho”', 'el concubinato también tiene derechos, según tu estado'], ['“si nos dejamos, los hijos no reciben nada”', 'los hijos tienen los mismos derechos, casados o no'], ['“la casa es solo de quien la pagó”', 'depende de cómo se compró: guarda tus comprobantes']],
  chars: [['monita', 770, 420, 270, { cara: 'ceja', izq: 'cintura', der: 'senala', fx: ['chispas'] }]],
  dato: 'Muchos códigos reconocen el <b>concubinato</b> (por ejemplo, tras cierto tiempo juntos o si tienen un hijo) con derechos como alimentos y herencia. <b>Los requisitos cambian por estado.</b>' },
  o: [VERDE, `Con papeles o sin papeles, ${it('tienes derechos.', VINO)}`, 'mama', { cara: 'sonrie' }] },

// 11 ─ CIVIL · rosa
'11-cancelar-el-gym': { t: CHAT, m: { bg: ROSA, tag: 'MEME LEGAL', area: 'CIVIL', title: `Intentar cancelar ${it('el gimnasio:')}`, fs: 70, who: '💪 GymFit Atención', headBg: '#6B1E2E',
  msgs: [[1, 'Hola, quiero cancelar mi membresía', '9:02'], [0, 'Claro 😊 solo venga en persona', '9:30'], [0, 'de 6:00 a 6:15 a.m., con 3 copias de su INE', '9:30'], [0, 'y un acta de nacimiento de su abuelita 🙃', '9:31']],
  chars: [['monita', 720, 470, 290, { cara: 'harta', izq: 'cintura', der: 'cel', fx: ['enojo'] }]],
  bubbles: [[700, 300, 340, 'ay, no. PROFECO existe 📢', 'der', AM, 36, 3]],
  dato: 'Si te ponen trabas para cancelar un servicio, guarda los mensajes y presenta una queja en <b>PROFECO</b> (Teléfono del Consumidor: 800 468 8722). Revisa qué dice tu contrato.' },
  o: [ROSA, `Los contratos se leen. ${it('Nosotros te ayudamos.')}`, 'vale'] },

// 12 ─ PENAL · amarillo
'12-yo-no-fui': { t: SCENE, m: { bg: AMAR, tag: 'MEME LEGAL', area: 'PENAL', title: `Cuando te acusan de algo ${it('que no hiciste', VINO)}:`, fs: 62,
  chars: [['hijo', 90, 460, 280, { cara: 'shock', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }], ['monita', 640, 450, 340, { cara: 'orgullo', izq: 'cintura', der: 'pluma', fx: ['chispas'] }]],
  bubbles: [[60, 320, 440, '“¡yo no fui! ¿voy y lo explico?” 😰', 'izq', BLANCO, 34, -2], [590, 300, 450, 'primero: tú eres inocente hasta que se pruebe lo contrario', 'der', BLANCO, 32, 3]],
  extra: boom(470, 600, 80, ROSA, '¡ALTO!', 32, -8),
  dato: 'Tienes derecho a que se presuma tu <b>inocencia</b> mientras no se demuestre lo contrario (Constitución, art. 20, apartado B). <b>No declares sin abogada</b>: explicarte solo puede empeorar las cosas.' },
  o: [AMAR, `Antes de explicar, ${it('asesórate.', VINO)}`, 'ana'] },

// 13 ─ FAMILIAR · lila · ternura
'13-pension-para-los-papas': { t: SCENE, m: { bg: LILA, tag: 'TERNURITA', area: 'FAMILIAR', title: `La pensión ${it('también va al revés:')}`, fs: 68,
  chars: [['abuela', 70, 470, 260, { cara: 'tierna', izq: 'abajo', der: 'cafe' }], ['abuelo', 300, 470, 260, { cara: 'tierna', izq: 'abajo', der: 'abajo' }], ['monita', 690, 450, 320, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }]],
  bubbles: [[60, 300, 480, '“nos cuidaron toda la vida… y ahora nadie nos ayuda” 🥲', 'izq', BLANCO, 32, -2], [620, 300, 400, 'los hijos también tienen obligación con sus papás 💜', 'der', AM, 32, 3]],
  dato: 'En general, la obligación de dar alimentos es <b>recíproca</b>: así como los papás deben a sus hijos, <b>los hijos deben a sus papás</b> si lo necesitan, según sus posibilidades.' },
  o: [LILA, `Cuidar a quien nos cuidó ${it('también es un derecho.')}`, 'abuela', { cara: 'sonrie' }] },

// 14 ─ CIVIL · azul
'14-el-abuelo-no-dejo-testamento': { t: GRID, m: { bg: AZUL, tag: 'INTESTADO', area: 'CIVIL', title: `El abuelo no dejó testamento. ${it('Y entonces empezó:')}`, fs: 56,
  cards: [['🏠', 'La tía', '“la casa es mía, yo lo cuidé”'], ['🚗', 'El primo', '“él me prometió la troca”'], ['📱', 'El grupo', '87 mensajes sin leer'], ['💸', 'El tío', '“¿y si la vendemos ya?”'], ['📜', 'Nadie', 'tiene los papeles'], ['🍿', 'La monita', '“primero: el intestado”']],
  chars: [['abuelo', 860, 790, 150, { cara: 'piensa', izq: 'barbilla', der: 'abajo' }, 0, 6]],
  dato: 'Si no hay testamento, se tramita un <b>intestado</b> y es la ley la que dice quién hereda (primero hijos y pareja). Hacer testamento evita estos pleitos.' },
  o: [AZUL, `Que la herencia no ${it('separe a la familia.')}`, 'abuela', { cara: 'sonrie' }] },

// 15 ─ PENAL · coral
'15-me-robaron-el-celular': { t: STEPS, m: { bg: CORAL, tag: 'SI TE PASA', area: 'PENAL', title: `Te robaron el celular. ${it('Haz esto hoy mismo:')}`, fs: 60,
  steps: ['Llama a tu compañía y pide <b>bloquear la línea y el IMEI</b>', 'Cambia contraseñas: correo, banco y redes', 'Avisa a tu banco si tenías apps', 'Denuncia: te sirve para el seguro y el bloqueo'],
  chars: [['monita', 730, 440, 290, { cara: 'enojada', izq: 'cintura', der: 'cel', fx: ['enojo'] }]],
  dato: 'El <b>IMEI</b> viene en la caja o en la factura. Guárdalo hoy, antes de necesitarlo. Bloquearlo evita que tu celular se use con otro chip.' },
  o: [CORAL, `Un mal día no tiene que ${it('volverse un problema mayor.')}`, 'vale'] },

// 16 ─ FAMILIAR · verde
'16-yo-le-compro-cosas': { t: MITOS, m: { bg: VERDE, tag: 'MITOS', area: 'PENSIÓN', title: `“Yo no doy pensión, ${it('yo le compro cosas', VINO)}”:`, fs: 60,
  mitos: [['“le compré unos tenis, ya con eso”', 'si hay pensión fijada, se paga como se fijó'], ['“le doy cuando puedo”', 'la pensión es periódica, no “cuando se pueda”'], ['“se lo doy en efectivo, sin recibo”', 'mejor por transferencia: así queda prueba']],
  chars: [['papa', 790, 430, 230, { cara: 'sospecha', izq: 'cintura', der: 'papel' }]],
  extra: boom(890, 380, 60, AM, '👟', 40, 8),
  dato: 'Los regalos están bien, pero <b>pueden no contar como pago de la pensión</b> que fijó el juez. Pagar con comprobante protege a los dos.' },
  o: [VERDE, `Pensión clara, ${it('cero pleitos.', VINO)}`, 'mama', { cara: 'sonrie' }] },

// 17 ─ CIVIL · rosa
'17-el-vecino-se-paso': { t: SCENE, m: { bg: ROSA, tag: 'MEME LEGAL', area: 'CIVIL', title: `Cuando el vecino ${it('“nomás se pasó tantito”')} con su barda:`, fs: 58,
  body: `<svg class="ab" style="left:300px;top:620px;z-index:2" width="380" height="260" viewBox="0 0 380 260"><g filter="url(#lapiz)" stroke="${T}" stroke-width="5"><rect x="10" y="60" width="360" height="190" fill="#C9A27A"/>${[0,1,2,3,4,5].map(i => `<path d="M${10 + i * 60} 60 v190" />`).join('')}${[0,1,2].map(i => `<path d="M10 ${120 + i * 60} h360" />`).join('')}<path d="M190 0 v260" stroke="#FF3B3B" stroke-dasharray="14 10" stroke-width="6"/></g><text x="200" y="30" font-family="Gaegu" font-weight="700" font-size="28" fill="#FF3B3B">tu límite</text></svg>`,
  chars: [['vecino', 60, 450, 270, { cara: 'risa', izq: 'cintura', der: 'pulgar' }], ['monita', 700, 440, 320, { cara: 'sospecha', izq: 'cintura', der: 'lupa' }]],
  bubbles: [[50, 310, 420, '“¡son nomás 40 centímetros, vecina!” 😅', 'izq', BLANCO, 32, -2], [640, 300, 400, '40 cm que no son suyos 📏', 'der', AM, 36, 3]],
  dato: 'Junta tu <b>escritura, el plano y fotos</b> con fecha. Un perito puede medir los límites. Intentar un acuerdo por escrito primero suele ahorrar tiempo y dinero.' },
  o: [ROSA, `Lo tuyo es tuyo. ${it('Te ayudamos a defenderlo.')}`, 'tia', { cara: 'sonrie' }] },

// 18 ─ PENAL · amarillo
'18-la-victima-tambien': { t: CHECK, m: { bg: AMAR, tag: 'ACOMPAÑAMIENTO', area: 'PENAL', title: `Si fuiste víctima de un delito, ${it('tú también tienes derechos:', VINO)}`, fs: 56,
  items: ['a recibir <b>asesoría jurídica</b>', 'a que te informen cómo va tu caso', 'a aportar pruebas (coadyuvar)', 'a la <b>reparación del daño</b>', 'a medidas de protección si corres riesgo'],
  chars: [['senora', 720, 440, 230, { cara: 'tierna', izq: 'abajo', der: 'papel' }], ['monita', 830, 470, 210, { cara: 'tierna', izq: 'cintura', der: 'corazon', fx: ['corazones'] }]],
  bubbles: [[700, 300, 340, 'no estás pidiendo un favor 💛', 'der', BLANCO, 34, 3]],
  dato: 'Son derechos de la víctima en la <b>Constitución, art. 20, apartado C</b>. Pide copia de tu denuncia y anota el número de carpeta de investigación.', datoT: '🤍 lo que sí debes saber:' },
  o: [AMAR, `Que te escuchen ${it('es lo mínimo.', VINO)}`, 'abuela', { cara: 'sonrie' }] },

// 19 ─ FAMILIAR · lila
'19-no-regresa-a-los-ninos': { t: CHAT, m: { bg: LILA, tag: 'MEME LEGAL', area: 'FAMILIAR', title: `Domingo, 7 p.m. ${it('Los niños tenían que regresar a las 6:')}`, fs: 54, who: '👤 Papá de los niños', headBg: '#4F7FC9',
  msgs: [[1, '¿Ya vienen? Mañana hay escuela 🙏', '6:20 p.m.'], [1, '¿Todo bien?', '6:45 p.m.'], [0, 'ahorita, estamos cenando 🍔', '7:10 p.m.'], [0, 'mejor los llevo mañana temprano 😎', '8:30 p.m.']],
  chars: [['mama', 730, 450, 280, { cara: 'enojada', izq: 'cintura', der: 'cel', fx: ['enojo'] }]],
  bubbles: [[700, 300, 340, 'otra vez 😤 (captura, captura)', 'der', BLANCO, 34, 3]],
  dato: 'Si hay convenio o resolución con <b>horarios de convivencia</b> y no se cumplen una y otra vez, guarda los mensajes y avísalo al juez. Lo que importa es la rutina de los niños.' },
  o: [LILA, `Los horarios también ${it('son por su bien.')}`, 'mama', { cara: 'sonrie' }] },

// 20 ─ CIVIL · azul
'20-mi-hermano-se-quedo-con-todo': { t: SCENE, m: { bg: AZUL, tag: 'HERENCIAS', area: 'CIVIL', title: `“Mi hermano ${it('se quedó con todo')} porque él vivía con mamá”:`, fs: 56,
  chars: [['hijo', 80, 460, 260, { cara: 'orgullo', izq: 'cintura', der: 'pulgar' }], ['vale', 330, 500, 230, { cara: 'llora', izq: 'mejilla', der: 'mejilla' }], ['monita', 680, 450, 320, { cara: 'ceja', izq: 'cintura', der: 'senala', fx: ['chispas'] }]],
  bubbles: [[60, 320, 430, '“yo la cuidé, así que la casa es mía” 🏠', 'izq', BLANCO, 32, -2], [620, 300, 410, 'eso no lo decide él: lo dice el testamento o la ley', 'der', AM, 32, 3]],
  dato: 'Si hay testamento, se respeta lo que dice. Si no, en el <b>intestado</b> los hijos heredan en general <b>por partes iguales</b>. Vivir en la casa no la hace tuya.' },
  o: [AZUL, `Lo que es de todos, ${it('se reparte entre todos.')}`, 'vale'] },
};

module.exports = { PIEZAS, VS, CHECK, STEPS, MITOS, CHAT, GRID, SCENE, it, ch, BLANCO, ROSITA, MENTA, PJ };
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
