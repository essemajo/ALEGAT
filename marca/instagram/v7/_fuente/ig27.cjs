// v27 — "Artículo del día" y "¿Sabías que…?": 18 publicaciones de leyes, artículos y datos curiosos + lámina de $199.
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, defs, css, D, boom } = require('./comun17.cjs');
const { oferta, caja, AZUL, VERDE, LILA, CORAL, AMAR } = require('./ig20.cjs');
const { GRID, SCENE, it, BLANCO } = require('./ig24.cjs');
const OUT = '/home/user/alegato/marca/instagram/v27/';
const ROSA_F = '#FF8FB8';

// sticker del artículo + lo que dice + la monita explicando
const ART = (m) => SCENE({ ...m, tag: 'ARTÍCULO DEL DÍA',
  body: caja(56, 300, 330, 250, AM, `<div class="ab g" style="left:0;right:0;top:12px;text-align:center;font-size:30px;color:${VINO}">ARTÍCULO</div><div class="ab br" style="left:0;right:0;top:44px;text-align:center;font-size:${m.nfs || 130}px;color:${T}">${m.n}</div><div class="ab g" style="left:10px;right:10px;bottom:14px;text-align:center;font-size:26px;color:${T}">${m.fuente}</div>`, -4)
    + caja(56, 580, 660, m.qh || 330, BLANCO, `<div class="ab g" style="left:22px;top:14px;font-size:28px;color:${VINO}">${m.literal ? '📜 lo que dice:' : '📜 en resumen:'}</div><div class="ab ${m.literal ? 'is' : 'g'}" style="left:24px;right:20px;top:58px;font-size:${m.qfs || (m.literal ? 50 : 38)}px;line-height:1.15;color:${T}">${m.q}</div>`, 1),
  chars: [['monita', 730, 470, 300, { cara: m.cara || 'orgullo', izq: 'cintura', der: m.brazo || 'senala', fx: ['chispas'] }]],
  bubbles: [[420, 310, 600, m.b, 'der', AM, 33, 3]],
});
// dato curioso grande
const SAB = (m) => SCENE({ ...m, tag: '¿SABÍAS QUE…?',
  body: caja(56, 330, 640, m.ch || 470, BLANCO, `<div class="ab g" style="left:24px;right:22px;top:20px;font-size:${m.cfs || 40}px;line-height:1.22;color:${T}">${m.card}</div>`, -1.5)
    + boom(930, 330, 80, AM, '¿!', 50, 10),
  chars: [['monita', 730, 470, 300, { cara: m.cara || 'shock', izq: m.izq || 'mejilla', der: m.brazo || 'mejilla', fx: m.fx || ['chispas'] }]],
  bubbles: m.b ? [[300, (m.ch || 470) + 360, 520, m.b, 'der', AM, 32, -2]] : [],
});

const PIEZAS = {
'01-robo-de-famelico': { t: SAB, m: { bg: CORAL, area: 'PENAL', title: `¿Es delito ${it('robar comida por hambre?')}`, fs: 66, cara: 'piensa', izq: 'cintura', brazo: 'barbilla', fx: ['pregunta'],
  card: 'El Código Penal Federal (<b>art. 379</b>) dice que <b>no se castiga</b> a quien, <b>una sola vez</b>, sin engaño ni violencia, toma lo <b>estrictamente indispensable</b> para sus necesidades o las de su familia en ese momento.',
  b: 'se llama “robo de famélico” 🍞',
  dato: 'Es una excepción muy específica que valora la autoridad caso por caso, y los códigos estatales tienen reglas parecidas. <b>No es un permiso para robar.</b>' },
  o: [CORAL, `Cada caso tiene su historia. ${it('Te escuchamos.')}`, 'abuela', { cara: 'sonrie' }] },

'02-art-308-pension': { t: ART, m: { bg: VERDE, area: 'FAMILIAR', title: `La pensión ${it('no es solo para comida', VINO)}`, fs: 66, n: '308', fuente: 'Código Civil Federal',
  q: 'Los alimentos incluyen <b>comida, ropa, vivienda y atención médica</b>. Y para niñas y niños, también su <b>educación</b>.',
  b: 'útiles, uniformes y doctor: también cuentan ✏️🩺',
  dato: 'Los códigos de Sonora, BC y BCS dicen algo muy parecido. El monto depende de lo que necesitan los hijos y de lo que puede dar quien paga.' },
  o: [VERDE, `Que no les falte nada ${it('de lo que la ley ya les da.', VINO)}`, 'mama', { cara: 'sonrie' }] },

'03-el-amparo-es-mexicano': { t: SAB, m: { bg: ROSA_F, area: 'HISTORIA', title: `El amparo ${it('es 100% mexicano')} 🇲🇽`, fs: 70, cara: 'enamora', izq: 'corazon', brazo: 'cintura', fx: ['corazones'],
  card: 'Nació en la <b>Constitución de Yucatán de 1841</b>, idea de <b>Manuel Crescencio Rejón</b>, y llegó a todo el país en <b>1847</b> gracias a <b>Mariano Otero</b>. Luego lo copiaron otros países.',
  b: '¡de ahí viene nuestro nombre! 💛',
  dato: 'Hoy el <b>juicio de amparo</b> protege a cualquier persona contra actos de autoridad que violen sus derechos humanos.' },
  o: [ROSA_F, `Amparar es ${it('nuestra razón de ser.')}`, 'abuela', { cara: 'sonrie' }] },

'04-art-17-carcel-por-deudas': { t: ART, m: { bg: AMAR, area: 'CIVIL', title: `¿Te pueden meter a la cárcel ${it('por deber dinero?', VINO)}`, fs: 58, n: '17', fuente: 'Constitución', literal: true,
  q: '“Nadie puede ser aprisionado por deudas de carácter puramente civil.”',
  b: 'por una deuda, no. por un fraude, sí puede ser delito ⚠️',
  dato: 'Lo que sí puede pasar: que te demanden y te embarguen bienes. Si un despacho de cobranza te amenaza con cárcel, <b>guarda los mensajes</b>.' },
  o: [AMAR, `Las amenazas no son la ley. ${it('Te explicamos tus opciones.', VINO)}`, 'tia', { cara: 'sonrie' }] },

'05-art-16-cateo': { t: ART, m: { bg: LILA, area: 'PENAL', title: `¿Pueden entrar a tu casa ${it('sin orden?')}`, fs: 64, n: '16', fuente: 'Constitución',
  q: 'Para catear un domicilio se necesita una <b>orden escrita de un juez</b> que diga el lugar, a quién se busca y qué objetos se buscan.',
  b: 'puedes preguntar: “¿me muestra la orden?” 📄',
  dato: 'Hay excepciones, como cuando se está cometiendo un delito en ese momento (flagrancia). Si pasa, <b>no te resistas</b>: anota nombres y hora, y busca asesoría.' },
  o: [LILA, `Conocer tus derechos ${it('te da calma.')}`, 'ana'] },

'06-art-321-pension-irrenunciable': { t: ART, m: { bg: AZUL, area: 'FAMILIAR', title: `¿Puedes “renunciar” ${it('a la pensión de tus hijos?')}`, fs: 60, n: '321', fuente: 'Código Civil Federal', literal: true, qfs: 46,
  q: '“El derecho de recibir alimentos no es renunciable, ni puede ser objeto de transacción.”',
  b: 'ni firmando: la pensión es de tus hijos 💙',
  dato: 'Aunque alguien firme “no quiero nada”, la pensión sigue siendo un derecho de los hijos. Los códigos de los estados dicen lo mismo.' },
  o: [AZUL, `Lo de tus hijos ${it('no se negocia.')}`, 'mama', { cara: 'sonrie' }] },

'07-48-y-72-horas': { t: ART, m: { bg: CORAL, area: 'PENAL', title: `48 y 72: ${it('dos números que debes saber')} ⏱️`, fs: 62, n: '16 y 19', nfs: 92, fuente: 'Constitución', qh: 360, qfs: 36,
  q: '⏱️ <b>48 horas:</b> lo máximo que el Ministerio Público puede retener a una persona antes de ponerla ante un juez.<br>⏱️ <b>72 horas:</b> el plazo del juez para decidir si la vincula a proceso.',
  b: 'anota la hora exacta de la detención 📝',
  dato: 'En delincuencia organizada el primer plazo puede llegar al doble, y el de 72 horas puede ampliarse si la defensa lo pide. Contar las horas importa.' },
  o: [CORAL, `En una detención, cada hora cuenta. ${it('Llámanos.')}`, 'abuela', { cara: 'sonrie' }] },

'08-divorcio-sin-causa': { t: SAB, m: { bg: VERDE, area: 'FAMILIAR', title: `¿Necesitas una “causa” ${it('para divorciarte?', VINO)}`, fs: 62, cara: 'guino', izq: 'cintura', brazo: 'pulgar',
  card: 'Ya no. En <b>2015 la Suprema Corte</b> dijo que obligar a probar una causa para divorciarse va contra el <b>libre desarrollo de la personalidad</b>. Basta con que una persona ya no quiera seguir casada.',
  b: 'se llama divorcio “sin causa” o incausado 💚',
  dato: 'Lo que sí hay que resolver: <b>hijos, pensión, convivencias y bienes</b>. Ahí es donde conviene asesorarse bien.' },
  o: [VERDE, `Cerrar un ciclo ${it('también se hace con calma.', VINO)}`, 'vale'] },

'09-art-17-justicia-gratuita': { t: ART, m: { bg: ROSA_F, area: 'TODAS', title: `La justicia en México ${it('es gratuita')}`, fs: 66, n: '17', fuente: 'Constitución',
  q: 'Los tribunales deben dar su servicio <b>de forma gratuita</b>: están <b>prohibidas las costas judiciales</b>.',
  b: '¿y entonces por qué se le paga a la abogada? 🤔',
  dato: 'Los juzgados no te cobran por resolver; lo que se paga es la <b>asesoría y la representación</b>. Si no puedes pagar, existen las <b>defensorías públicas</b>.' },
  o: [ROSA_F, `Asesoría clara, ${it('precio claro.')}`, 'vale'] },

'10-datos-curiosos-derecho': { t: GRID, m: { bg: AMAR, tag: 'DATOS CURIOSOS', area: 'DERECHO MX', title: `6 datos curiosos ${it('del derecho en México', VINO)} 🤓`, fs: 62, rh: 275, sfs: 26,
  cards: [['🇲🇽', 'El amparo', 'nació en Yucatán en 1841'], ['📜', 'La Constitución', 'se promulgó en Querétaro el 5 de febrero de 1917'], ['⚖️', '12 de julio', 'es el Día del Abogado en México'], ['👩‍⚖️', 'La Corte', '9 ministras y ministros, elegidos por voto en 2025'], ['🙈', 'La venda', 'de la justicia: juzgar sin ver a quién'], ['👷', 'El art. 123', 'protege a quienes trabajan desde 1917']],
  chars: [['monita', 860, 850, 150, { cara: 'feliz', izq: 'cintura', der: 'pulgar' }, 0, 6]],
  dato: '¿Cuál no sabías? <b>Comenta el número</b> 👇 Y guárdalo para tu próxima plática de sobremesa.' },
  o: [AMAR, `Saber de leyes ${it('no tiene que ser aburrido.', VINO)}`, 'tia', { cara: 'sonrie' }] },

'11-art-8-derecho-de-peticion': { t: ART, m: { bg: LILA, area: 'TODAS', title: `Tienes derecho ${it('a que te respondan')} 📩`, fs: 64, n: '8', nfs: 150, fuente: 'Constitución',
  q: 'Si le pides algo a una autoridad <b>por escrito y de forma respetuosa</b>, tiene que contestarte <b>por escrito</b> y en <b>breve término</b>.',
  b: 'guarda tu acuse de recibido 📎',
  dato: 'Se llama <b>derecho de petición</b>. Si la autoridad no te contesta, se puede reclamar.' },
  o: [LILA, `¿No te contestan? ${it('Te decimos qué sigue.')}`, 'ana'] },

'12-nadie-menor-de-18-se-casa': { t: SAB, m: { bg: AZUL, area: 'FAMILIAR', title: `En México, ${it('nadie menor de 18')} puede casarse`, fs: 62, cara: 'orgullo', izq: 'cintura', brazo: 'alto',
  card: 'Desde <b>2019</b>, el Código Civil Federal pide <b>18 años sin excepciones</b>, y hoy <b>todos los estados</b> prohíben el matrimonio de menores. Antes, en muchos lugares bastaba con el permiso de los papás.',
  b: 'niñas y niños, a la escuela, no al altar 💙',
  dato: 'Tampoco se vale la “unión” informal con menores. Si sabes de un caso, se puede denunciar ante el <b>DIF</b> o la <b>Fiscalía</b>.' },
  o: [AZUL, `Proteger a la infancia ${it('es tarea de todos.')}`, 'nina', { cara: 'feliz' }] },

'13-legitima-defensa': { t: SAB, m: { bg: CORAL, area: 'PENAL', title: `¿Defenderte ${it('es delito?')}`, fs: 72, cara: 'ceja', izq: 'cintura', brazo: 'senala',
  card: 'No hay delito si repeles una <b>agresión real, actual o a punto de ocurrir</b>, que no tenía derecho a hacerte, defendiéndote con <b>necesidad racional</b> y <b>sin haberla provocado</b>.<br><span style="font-size:30px">— Código Penal Federal, art. 15, fr. IV</span>',
  b: 'la defensa debe ser necesaria y proporcional ⚖️',
  dato: 'Se llama <b>legítima defensa</b> y se revisa caso por caso. Si te pasó, <b>no declares sin abogada</b>.' },
  o: [CORAL, `Si te defendiste, ${it('cuenta con asesoría.')}`, 'ana'] },

'14-amparo-15-dias': { t: ART, m: { bg: VERDE, area: 'AMPARO', title: `Para un amparo, ${it('el reloj corre', VINO)} ⏳`, fs: 66, n: '17', fuente: 'Ley de Amparo',
  q: 'El plazo general para presentar una demanda de amparo es de <b>15 días hábiles</b>, contados desde que te notifican o te enteras del acto.',
  b: 'días hábiles: sin fines de semana ni festivos 📅',
  dato: 'Hay excepciones con plazos distintos (por ejemplo, en materia penal o agraria). Si te llegó una resolución que te afecta, <b>no esperes</b>.' },
  o: [VERDE, `No dejes que se te pase ${it('el plazo.', VINO)}`, 'tia', { cara: 'sonrie' }] },

'15-art-14-sin-juicio-no': { t: ART, m: { bg: ROSA_F, area: 'CIVIL', title: `Nadie puede quitarte tu casa ${it('sin un juicio')}`, fs: 60, n: '14', fuente: 'Constitución',
  q: 'Nadie puede ser privado de su <b>libertad, propiedades o derechos</b> sin un <b>juicio</b> ante tribunales, siguiendo las formalidades del procedimiento.',
  b: 'y ninguna ley nueva se aplica hacia atrás para perjudicarte',
  dato: 'Si te llega un aviso de desalojo o embargo, revisa de dónde viene y si hubo juicio. <b>Con tiempo hay más opciones.</b>' },
  o: [ROSA_F, `Tu casa, tu tranquilidad. ${it('Te ayudamos a revisarlo.')}`, 'abuela', { cara: 'sonrie' }] },

'16-testamento-a-mano': { t: SAB, m: { bg: AMAR, area: 'CIVIL', title: `¿Un testamento escrito a mano ${it('vale?', VINO)}`, fs: 60, cara: 'piensa', izq: 'cintura', brazo: 'pluma',
  card: 'Puede valer: se llama <b>testamento ológrafo</b>. Debe estar escrito <b>completo de tu puño y letra</b>, con fecha y firma, y <b>depositarse</b> donde lo indique la ley de tu estado.',
  b: 'si falta un requisito, no vale ✍️',
  dato: 'Las reglas cambian por estado. Lo más seguro es hacerlo ante <b>notario</b>, y en septiembre, el Mes del Testamento, suele haber descuentos 😉' },
  o: [AMAR, `Deja un camino, ${it('no un pleito.', VINO)}`, 'abuela', { cara: 'sonrie' }] },

'17-art-22-penas-prohibidas': { t: ART, m: { bg: LILA, area: 'PENAL', title: `Castigos que ${it('la Constitución prohíbe')} 🚫`, fs: 62, n: '22', fuente: 'Constitución', qfs: 37,
  q: 'Pena de muerte, mutilación, infamia, marcas, azotes, palos, <b>tormento de cualquier tipo</b>, multas excesivas y confiscación de bienes.',
  b: 'y toda pena debe ser proporcional al delito ⚖️',
  dato: 'Por eso <b>nadie puede torturarte</b> para que confieses. Si te pasó, denúncialo y busca asesoría.' },
  o: [LILA, `Tus derechos valen ${it('en todo momento.')}`, 'vale'] },

'18-art-1-todas-las-personas': { t: ART, m: { bg: AZUL, area: 'DERECHOS', title: `La regla más importante: ${it('el artículo 1')}`, fs: 62, n: '1', nfs: 160, fuente: 'Constitución', qfs: 35, qh: 350,
  q: 'Todas las personas tienen los derechos humanos de la Constitución y de los tratados. Está <b>prohibido discriminar</b> por origen, género, edad, discapacidad, salud, religión, preferencias sexuales o estado civil, entre otras razones.',
  b: 'todas las personas. sin excepción 💛',
  dato: 'Si te discriminan, puedes acudir al <b>CONAPRED</b> o a la comisión de derechos humanos de tu estado.' },
  o: [AZUL, `Aquí te escuchamos ${it('sin juzgarte.')}`, 'ana'] },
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
