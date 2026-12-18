const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v8/';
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
const AREA = { Penal: C.anil, Civil: '#B5781C', Familiar: C.vino, 'Tip': C.verde };
const etq = (txt, area, bg) => `<div class="ab" style="left:80px;top:64px;display:flex;gap:12px;font-family:Inter;font-weight:700;font-size:25px;letter-spacing:.08em"><span style="border:3px solid ${C.tinta};border-radius:99px;padding:8px 18px;background:#fff">${txt}</span>${area ? `<span style="background:${AREA[area] === bg ? C.mostaza : AREA[area]};color:${AREA[area] === bg ? C.tinta : '#fff'};border-radius:99px;padding:11px 20px">${area.toUpperCase()}</span>` : ''}</div>`;
const lista = (x, y, w, items, size = 36, icon = '✔') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;font-family:Inter;font-weight:500;font-size:${size}px;line-height:1.25;color:${C.tinta}">${items.map(([b, t], i) => `<div style="display:flex;gap:16px;margin-bottom:${size * 0.7}px"><span style="flex:none;width:${size * 1.4}px;height:${size * 1.4}px;border:4px solid ${C.tinta};border-radius:12px;background:#fff;display:flex;align-items:center;justify-content:center;font-family:Gaegu;font-weight:700;font-size:${size}px;color:${C.vino};transform:rotate(${[-4, 3, -2, 4, -3][i % 5]}deg)">${icon === '#' ? i + 1 : icon}</span><span><b>${b}</b>${t ? ` <span style="color:#5d554c">${t}</span>` : ''}</span></div>`).join('')}</div>`;
const def = (y, palabra, fon, texto, ej) => `<div class="ab" style="left:70px;right:70px;top:${y}px;background:#fff;border:4px solid ${C.tinta};border-radius:22px;box-shadow:8px 8px 0 ${C.tinta};padding:24px 32px">
<div style="display:flex;align-items:baseline;gap:16px"><span class="h" style="font-size:58px;color:${C.vino}">${palabra}</span><span class="s" style="font-size:34px;color:#8f867a">${fon}</span></div>
<div style="font-family:Inter;font-weight:500;font-size:32px;line-height:1.3;margin-top:8px">${texto}</div>${ej ? `<div class="mano" style="font-size:34px;color:${C.anil};margin-top:10px">${ej}</div>` : ''}</div>`;
const sello = (x, y, txt, c, r = -12) => `<div class="ab" style="left:${x}px;top:${y}px;border:7px solid ${c};color:${c};border-radius:16px;padding:6px 22px;font-family:'Bricolage Grotesque';font-weight:800;font-size:64px;letter-spacing:.04em;transform:rotate(${r}deg);opacity:.92">${txt}</div>`;
const piezas = [
['00-portada', `<div class="p" style="background:${C.vino}">
${G(80, 80, 50, 'paquete ✦ guárdalo', `color:${C.mostaza}`)}
${T(80, 150, 920, 118, 'Guía de supervivencia legal', `color:${C.crema}`)}
<div class="s ab" style="left:80px;top:520px;font-size:80px;color:${C.mostaza}">(con memes)</div>
${M(540, 640, 430, { izq: 'carpeta', der: 'megafono', cara: 'risa', fx: ['chispas'] })}
${lista(80, 700, 450, [['palabras raras', ''], ['checklists', ''], ['mitos', ''], ['tus derechos', '']], 34, '✦').replace(/color:\$\{C.tinta\}/, '').replace('color:#2A2420', `color:${C.crema}`)}
<div class="ab" style="left:80px;top:1130px;font-family:Inter;font-weight:700;font-size:28px;letter-spacing:.14em;color:${C.crema};opacity:.85">PENAL · CIVIL · FAMILIAR</div>
${logo('#e6c9c4')}</div>`],
['01-diccionario-pagare', `<div class="p" style="background:${C.mostaza}">${etq('DICCIONARIO LEGAL EN CRISTIANO #1', 'Civil', C.mostaza)}
${T(80, 150, 600, 80, 'Te dicen <span class="s">“firma este pagaré”</span> y tú:')}
${M(660, 130, 360, { izq: 'palma', der: 'palma', cara: 'ceja', fx: ['pregunta'] })}
${def(640, 'Pagaré', '(pa·ga·ré)', 'Un papel donde <b>prometes pagar</b> una cantidad en una fecha. Si no pagas, <b>te lo pueden cobrar en juicio</b>.', '→ o sea: no es “un papelito”, es una deuda firmada.')}
${logo(C.tinta)}</div>`],
['02-diccionario-patria-potestad', `<div class="p" style="background:${C.rosa}">${etq('DICCIONARIO LEGAL EN CRISTIANO #2', 'Familiar', C.rosa)}
${T(80, 150, 920, 70, 'No es lo mismo <span style="color:' + C.vino + '">patria potestad</span> que <span style="color:' + C.vino + '">custodia</span> 👀')}
${def(370, 'Patria potestad', '', 'Los <b>derechos y deberes</b> de mamá y papá sobre sus hijas e hijos: cuidarles, educarles, representarles.')}
${def(660, 'Custodia', '', '<b>Con quién viven</b> las niñas y niños en el día a día.', '→ divorciarse no quita la patria potestad.')}
${M(770, 940, 240, { izq: 'cintura', der: 'pulgar', cara: 'guino' })}
${logo(C.vino)}</div>`],
['03-diccionario-herencias', `<div class="p" style="background:#DCE7D2">${etq('DICCIONARIO LEGAL EN CRISTIANO #3', 'Civil', '#DCE7D2')}
${T(80, 150, 900, 74, 'Palabras que vas a oír en una <span style="color:' + C.vino + '">herencia</span>:')}
${def(360, 'Albacea', '', 'La persona que <b>administra la herencia</b> y la reparte como dice el testamento o la ley.', '→ no es dueña: es la encargada.')}
${def(690, 'Intestado', '', 'Cuando alguien fallece <b>sin testamento</b>. Hay camino: un juicio para definir quién hereda.')}
${M(60, 1000, 220, { izq: 'abajo', der: 'barbilla', cara: 'piensa', fx: ['pregunta'] })}
${logo()}</div>`],
['04-mito-divorcio-hijos', `<div class="p" style="background:${C.crema}">${etq('¿MITO O REALIDAD?', 'Familiar', C.crema)}
${T(80, 160, 920, 96, `${q('Si me divorcio, pierdo a mis hijos.')}`)}
${sello(560, 470, 'MITO', C.rojo, -10)}
${M(90, 440, 420, { izq: 'cintura', der: 'alto', cara: 'enojada' })}
${card(1010, 'Divorciarte <b>no te quita</b> la patria potestad. La custodia y las convivencias se deciden pensando en lo mejor para tus hijas e hijos.')}
${logo()}</div>`],
['05-vf-divorcio-firma', `<div class="p" style="background:${C.anil}">${etq('¿VERDADERO O FALSO?', 'Familiar', C.anil)}
${T(80, 160, 920, 88, `${q('Si no firma, no hay divorcio.', C.mostaza)}`, `color:${C.crema}`)}
${sello(600, 470, 'FALSO', C.mostaza, 8)}
${M(110, 430, 420, { izq: 'palma', der: 'palma', cara: 'ceja', piernas: 'cruzadas' })}
${card(1010, 'Hoy basta con que <b>una persona lo pida</b>: un juez puede decretar el divorcio aunque la otra no quiera. Lo que sí se negocia: hijos, pensión y bienes.')}
${logo('#c9c3d9')}</div>`],
['06-checklist-renta', `<div class="p" style="background:#FBFAF6">${etq('CHECKLIST', 'Civil', '#FBFAF6')}
${T(80, 150, 640, 80, `Antes de firmar un <span style="color:${C.vino}">contrato de renta</span>:`)}
${M(720, 90, 300, { izq: 'cintura', der: 'lupa', cara: 'sospecha' })}
${lista(80, 520, 920, [['¿Cuánto dura?', 'y cómo se renueva.'], ['El depósito:', '¿cuándo y cómo te lo regresan?'], ['Reparaciones:', '¿quién paga qué?'], ['Salida anticipada:', '¿hay penalización?'], ['Fotos del lugar', 'con fecha, el día que entras.']], 44, '#')}
${logo()}</div>`],
['07-checklist-terreno', `<div class="p" style="background:#F6E3C6">${etq('CHECKLIST', 'Civil', '#F6E3C6')}
${T(80, 150, 640, 80, `Antes de comprar un <span style="color:${C.vino}">terreno o casa</span>:`)}
${M(720, 90, 300, { izq: 'carpeta', der: 'carpeta', cara: 'sospecha', tilt: -5 })}
${lista(80, 520, 920, [['Que quien vende sea el dueño:', 'pide ver las escrituras.'], ['Que esté libre de deudas:', 'pide el certificado de libertad de gravamen.'], ['Predial y agua', 'al corriente.'], ['¿Es ejidal?', 'tiene reglas especiales: pregunta antes.'], ['Firma ante notario', 'y que se inscriba a tu nombre.']], 40, '#')}
${logo()}</div>`],
['08-si-te-detienen', `<div class="p" style="background:${C.anil}">${etq('TUS DERECHOS', 'Penal', C.anil)}
${T(80, 150, 640, 84, `Si te detienen, <span style="color:${C.mostaza}">tienes derecho a:</span>`, `color:${C.crema}`)}
${M(700, 110, 320, { izq: 'cintura', der: 'alto', cara: 'orgullo' })}
<div class="ab" style="left:70px;right:70px;top:540px;background:${C.crema};border:4px solid ${C.tinta};border-radius:24px;padding:36px 30px 6px">
${lista(0, 0, 860, [['Saber por qué', 'te detienen y cuáles son tus derechos.'], ['Guardar silencio.', 'No te pueden obligar a declarar.'], ['Una defensa', 'desde el momento de la detención.'], ['Avisar', 'a un familiar o persona de confianza.']], 36, '✔').replace('class="ab" style="left:0px;top:0px;', 'style="')}
</div>
${G(80, 1170, 30, 'Constitución, art. 20 apartado B · Código Nacional de Procedimientos Penales', `width:920px;color:#c9c3d9;font-family:Inter;font-weight:500`)}
${logo('#c9c3d9')}</div>`],
['09-pagare-reglas', `<div class="p" style="background:${C.rosa}">${etq('3 REGLAS DE ORO', 'Civil', C.rosa)}
${T(80, 150, 920, 92, `Pagarés: <span class="s" style="color:${C.vino}">lo que nadie te dice</span>`)}
${lista(80, 420, 600, [['Nunca lo firmes en blanco.', 'Ni “ahorita lo llenamos”.'], ['Cuando pagues, pide recibo', 'o que te regresen el pagaré.'], ['Guarda todo:', 'recibos, transferencias, mensajes.']], 36, '#')}
${M(680, 470, 340, { izq: 'cintura', der: 'pluma', cara: 'enojada', fx: ['enojo'] }, 'transform:scaleX(-1)')}
${G(700, 1000, 50, '¿en blanco?<br>ni loca 🙅', `color:${C.vino};transform:rotate(-6deg)`)}
${logo(C.vino)}</div>`],
['10-que-cubre-pension', `<div class="p" style="background:${C.crema}">${etq('PENSIÓN', 'Familiar', C.crema)}
${T(80, 150, 920, 84, `La pensión <span style="color:${C.vino}">no es solo comida</span> 🍎`)}
<div class="ab" style="left:70px;right:70px;top:380px;display:grid;grid-template-columns:repeat(3,1fr);gap:24px">
${[['🍲', 'Comida'], ['👕', 'Ropa'], ['🏠', 'Casa'], ['🩺', 'Salud'], ['📚', 'Escuela'], ['⚽', 'y más, según el caso']].map(([e, t], i) => `<div style="background:#fff;border:4px solid ${C.tinta};border-radius:22px;box-shadow:6px 6px 0 ${C.tinta};height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(${[-2, 1.5, -1, 2, -1.5, 1][i]}deg)"><div style="font-size:76px">${e}</div><div class="mano" style="font-size:40px;text-align:center;line-height:1">${t}</div></div>`).join('')}</div>
${M(80, 860, 260, { izq: 'abajo', der: 'senala', cara: 'feliz' })}
${G(380, 960, 44, 'El monto depende de lo que necesitan<br>y de lo que puede dar quien paga.', 'color:' + C.vino)}
${logo()}</div>`],
['11-convivencia-pension', `<div class="p" style="background:#CFE0EE">${etq('PREGUNTA QUE ME HACEN MUCHO', 'Familiar', '#CFE0EE')}
${T(80, 150, 920, 72, `${q('Si no paga pensión, ¿le niego ver a los niños?')}`)}
${M(80, 420, 400, { izq: 'barbilla', der: 'palma', cara: 'piensa' })}
${G(530, 520, 62, 'respira…<br>son dos cosas<br>separadas 🧩', `color:${C.anil};transform:rotate(4deg)`)}
${card(1000, 'Convivir con sus papás es <b>un derecho de tus hijas e hijos</b>. Si no paga pensión, eso se reclama <b>por la vía legal</b>, no quitando las visitas.')}
${logo()}</div>`],
['12-cobradores', `<div class="p" style="background:${C.mostaza}">${etq('DEUDAS', 'Tip', C.mostaza)}
${T(80, 150, 640, 74, `Lo que un despacho de cobranza <span style="color:${C.vino}">NO puede hacer</span>:`)}
${M(720, 100, 300, { izq: 'cintura', der: 'alto', cara: 'enojada', fx: ['enojo'] })}
${lista(80, 560, 920, [['Amenazarte', 'ni insultarte.'], ['Llamarte fuera de horario:', 'solo de 7:00 a 22:00 h.'], ['Cobrarle a quien no es', 'deudor, aval u obligado.'], ['Hacerse pasar', 'por autoridad o juzgado.']], 42, '✖')}
${G(80, 1130, 34, 'Si te pasa: queja en el REDECO de la CONDUSEF. Si hay amenazas graves, denuncia.', 'width:920px;font-family:Inter;font-weight:700;font-size:30px')}
${logo(C.tinta)}</div>`],
['13-pruebas', `<div class="p" style="background:#FBFAF6">${etq('TIP DE ORO', 'Tip', '#FBFAF6')}
${T(80, 150, 920, 80, `Cómo guardar <span style="color:${C.vino}">pruebas</span> como profesional 📸`)}
${lista(80, 420, 580, [['Captura completa:', 'que se vea el nombre o número y la fecha.'], ['No edites,', 'no recortes, no borres.'], ['Respáldalo', 'en la nube o en otro teléfono.'], ['Anota', 'qué pasó, cuándo y quién estaba.']], 34, '#')}
${M(680, 460, 340, { izq: 'abajo', der: 'cel', cara: 'sospecha', fx: ['chispas'] })}
${G(690, 980, 44, 'modo detective<br>activado 🕵️', `color:${C.anil};transform:rotate(-5deg)`)}
${logo()}</div>`],
['14-testamento', `<div class="p" style="background:#DCE7D2">${etq('¿MITO O REALIDAD?', 'Civil', '#DCE7D2')}
${T(80, 160, 920, 90, `${q('El testamento es para gente rica.')}`)}
${sello(600, 440, 'MITO', C.rojo, -8)}
${M(100, 420, 400, { izq: 'cintura', der: 'pluma', cara: 'guino' })}
${card(990, 'Un testamento <b>le ahorra pleitos a tu familia</b>, tengas mucho o poco. Y cada septiembre (Mes del Testamento) las notarías suelen dar <b>descuentos</b>.')}
${logo()}</div>`],
['15-verifica-cedula', `<div class="p" style="background:${C.crema}">${etq('ANTES DE CONTRATAR', 'Tip', C.crema)}
${T(80, 150, 920, 86, `¿Tu abogada <span style="color:${C.vino}">sí es abogada</span>? 🧐`)}
${M(80, 400, 400, { izq: 'cintura', der: 'lupa', cara: 'sospecha' })}
<div class="ab" style="left:520px;top:440px;width:480px;background:#fff;border:4px solid ${C.tinta};border-radius:22px;box-shadow:8px 8px 0 ${C.tinta};padding:26px 28px;font-family:Inter">
<div style="font-weight:700;font-size:26px;color:#8f867a;letter-spacing:.08em">REGISTRO NACIONAL DE PROFESIONISTAS</div>
<div style="margin-top:16px;border:3px solid #ccc;border-radius:12px;padding:12px 16px;font-size:30px;color:#8f867a">Nombre o cédula… 🔍</div>
<div class="mano" style="font-size:38px;margin-top:16px;color:${C.vino}">← búscala gratis en la página de la SEP</div></div>
${card(1000, 'Toda persona que ejerce como abogada o abogado debe tener <b>cédula profesional</b>. Pídela y verifícala: tarda un minuto.')}
${logo()}</div>`],
['16-cierre', `<div class="p" style="background:${C.vino}">${confeti()}
${T(80, 120, 920, 96, 'Y si tu caso no salió en ningún meme…', `color:${C.crema};text-align:center`)}
${M(330, 430, 420, { izq: 'saluda', der: 'carpeta', cara: 'feliz', fx: ['chispas'] })}
<div class="ab" style="left:110px;right:110px;top:1030px;background:${C.crema};border:4px solid ${C.tinta};border-radius:22px;box-shadow:8px 8px 0 ${C.mostaza};padding:22px 28px;text-align:center"><div class="h" style="font-size:52px">Cuéntamelo con tus palabras.</div><div style="font-family:Inter;font-weight:500;font-size:28px;margin-top:6px">Primera consulta $199 · cédula verificable · resumen por escrito</div></div>
${logo('#e6c9c4')}</div>`],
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
