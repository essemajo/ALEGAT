const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v10/';
const marca = (l, o) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M58.2 14 L60.6 14 L31.61 97.5 Q30.9 101.5 35.5 101.5 L39.5 101.5 L39.5 103.5 L19.5 103.5 L19.5 101.5 L24 101.5 Q28.6 101.5 29.21 97.5 Z" fill="${l}"/><path d="M58.2 14 L63 14 L90.35 97.5 Q91.2 101.5 96 101.5 L101 101.5 L101 103.5 L74 103.5 L74 101.5 L76.5 101.5 Q80 101.5 80.56 97.5 Z" fill="${l}"/><g fill="${o}"><path d="M60.6 4.4 L62.8 7.6 L60.6 10.8 L58.4 7.6 Z"/><rect x="12" y="59.3" width="96" height="1.8"/><path d="M7 81.9 Q8 88.8 17 89.1 Q26 88.8 27 81.9 Z M93 81.9 Q94 88.8 103 89.1 Q112 88.8 113 81.9 Z"/></g><g stroke="${o}" fill="none" stroke-width=".8"><path d="M17 61 L7.4 81 M17 61 L26.6 81 M103 61 L93.4 81 M103 61 L112.6 81 M5.6 81 H28.4 M91.6 81 H114.4"/></g></svg>`;
const logo = (c = '#8f867a', b = 46) => `<div style="position:absolute;left:0;right:0;bottom:${b}px;display:flex;justify-content:center;align-items:center;gap:10px;color:${c};opacity:.9;z-index:5"><div style="width:44px;height:44px">${marca(c, c)}</div><span style="font-family:Cinzel;font-weight:600;letter-spacing:.16em;font-size:24px">AMPARA</span></div>`;
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Patrick+Hand+SC&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:1080px;height:1350px;position:relative;overflow:hidden}.ab{position:absolute}
.let{font-family:'Patrick Hand SC';letter-spacing:.02em;line-height:1.02;text-align:center}.g{font-family:Gaegu;font-weight:700}
</style>`;
const grano = `<svg class="ab" style="inset:0;z-index:4;pointer-events:none" width="1080" height="1350"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const M = (x, y, w, o, extra = '') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;${extra}">${lic(o)}</div>`;
const LET = (y, size, html, color, extra = '') => `<div class="let ab" style="left:80px;right:80px;top:${y}px;font-size:${size}px;color:${color};${extra}">${html}</div>`;
const marca2 = (t, bg, c) => `<span style="background:${bg};color:${c};padding:0 14px;border-radius:12px;display:inline-block;transform:rotate(-1.5deg)">${t}</span>`;
const burbuja = (x, y, w, txt, size = 40, cola = 'abajo-izq', bg = '#FFF8EC') => `<div class="ab g" style="left:${x}px;top:${y}px;width:${w}px;background:${bg};border:4px solid ${C.tinta};border-radius:44px;padding:18px 26px;font-size:${size}px;line-height:1.05;text-align:center;color:${C.tinta}">${txt}<svg style="position:absolute;${cola === 'abajo-izq' ? 'left:60px' : 'right:60px'};bottom:-38px" width="50" height="42"><path d="M4 0 L${cola === 'abajo-izq' ? '10 38 L38' : '42 38 L14'} 0" fill="${bg}" stroke="${C.tinta}" stroke-width="4" stroke-linejoin="round"/><rect x="0" y="-6" width="50" height="9" fill="${bg}"/></svg></div>`;
const nube = (x, y, w, c = '#FFF8EC', borde = true) => `<svg class="ab" style="left:${x}px;top:${y}px" width="${w}" height="${w * 0.42}" viewBox="0 0 200 84" overflow="visible"><g filter="url(#lapiz)"><path d="M20 76 Q0 76 4 60 Q8 44 30 48 Q30 22 58 24 Q72 4 98 12 Q118 0 134 18 Q160 12 166 36 Q196 36 194 58 Q194 78 172 76 Z" fill="${c}" ${borde ? L : ''}/></g></svg>`;
const sombra = (x, y, w) => `<div class="ab" style="left:${x}px;top:${y - 45}px;width:${w}px;height:${w * 0.12}px;border-radius:50%;background:rgba(0,0,0,.16)"></div>`;
const flor = (x, y, s, c1, c2, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-15" rx="9" ry="15" fill="${c1}" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="${c2}"/></g>`;
const hoja = (x, y, s, c, r) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 Q14 -20 0 -44 Q-14 -20 0 0 Z M0 0 V-40" fill="${c}" stroke="${c}" stroke-width="1"/>`;
const marcoFlores = (c1, c2, c3) => { let g = ''; const pts = []; for (let i = 0; i <= 10; i++) { pts.push([60 + i * 96, 60], [60 + i * 96, 1290]); } for (let j = 1; j < 13; j++) { pts.push([60, 60 + j * 98], [1020, 60 + j * 98]); }
  pts.forEach(([x, y], i) => { g += i % 3 === 0 ? flor(x, y, 1.5, c1, c2, i * 17) : i % 3 === 1 ? hoja(x, y, 1.1, c3, i * 47) + hoja(x, y, 0.9, c3, i * 47 + 120) : flor(x, y, 0.9, c2, c1, i * 31); });
  return `<svg class="ab" style="inset:0" width="1080" height="1350"><g filter="url(#lapiz)">${g}</g></svg>`; };
const papelPicado = (cols) => `<svg class="ab" style="left:0;top:0" width="1080" height="260"><path d="M0 30 Q540 70 1080 30" fill="none" stroke="${C.crema}" stroke-width="3"/>${Array.from({ length: 9 }, (_, i) => { const x = 20 + i * 118, y = 34 + Math.sin(i / 8 * Math.PI) * 18; const c = cols[i % cols.length];
  return `<g transform="translate(${x} ${y}) rotate(${(i % 2 ? 3 : -3)})"><path d="M0 0 H100 V120 L88 132 L76 120 L64 132 L50 120 L36 132 L24 120 L12 132 L0 120 Z" fill="${c}"/><circle cx="50" cy="52" r="16" fill="${C.vino}"/><path d="M20 30 h10 v10 h-10z M70 30 h10 v10 h-10z M20 84 l10 -10 l10 10 z M60 84 l10 -10 l10 10 z M42 96 h16 v8 h-16z" fill="${C.vino}"/></g>`; }).join('')}</svg>`;
const sofa = (x, y, w, c) => `<svg class="ab" style="left:${x}px;top:${y}px" width="${w}" height="${w * 0.5}" viewBox="0 0 400 200" overflow="visible"><g filter="url(#lapiz)" ${L} stroke-width="5"><rect x="20" y="10" width="360" height="120" rx="40" fill="${c}"/><rect x="0" y="90" width="80" height="100" rx="30" fill="${c}"/><rect x="320" y="90" width="80" height="100" rx="30" fill="${c}"/><rect x="60" y="110" width="280" height="70" rx="20" fill="${c}"/><path d="M60 196 v14 M340 196 v14" stroke-width="10"/></g></svg>`;
const P1 = { peinado: 'bob', piel: '#C58A63', pelo: '#2B2B2B', saco: '#5BA88C', sueter: true };
const P2 = { peinado: 'chongo', piel: '#F0C8A8', pelo: '#8A5A2B', saco: '#F2A541', sueter: true };
const objeto = (tipo) => ({
  papeles: `<rect x="30" y="20" width="110" height="140" rx="6" fill="#fff" ${L} stroke-width="5" transform="rotate(-8 85 90)"/><rect x="50" y="30" width="110" height="140" rx="6" fill="#fff" ${L} stroke-width="5"/><path d="M68 60 h74 M68 82 h74 M68 104 h56 M68 126 h74" stroke="#bbb" stroke-width="6" stroke-linecap="round"/>`,
  capturas: `<rect x="50" y="10" width="100" height="170" rx="18" fill="${C.tinta}"/><rect x="60" y="26" width="80" height="136" rx="6" fill="#EAF1F8"/><rect x="66" y="40" width="54" height="22" rx="8" fill="#fff"/><rect x="80" y="72" width="54" height="22" rx="8" fill="#DCF8C6"/><rect x="66" y="104" width="60" height="22" rx="8" fill="#fff"/>`,
  fechas: `<rect x="30" y="30" width="140" height="130" rx="12" fill="#fff" ${L} stroke-width="5"/><rect x="30" y="30" width="140" height="36" rx="12" fill="${C.rojo}" ${L} stroke-width="5"/><path d="M62 18 v26 M138 18 v26" ${L} stroke-width="8"/><text x="100" y="138" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="64" fill="${C.tinta}">18</text>`,
  preguntas: `<rect x="40" y="16" width="120" height="160" rx="8" fill="${C.mostaza}" ${L} stroke-width="5"/><rect x="56" y="30" width="96" height="134" fill="#FFF8EC"/><path d="M68 56 h70 M68 84 h70 M68 112 h50" stroke="#c9b9a0" stroke-width="5" stroke-linecap="round"/><text x="132" y="150" font-family="Gaegu" font-weight="700" font-size="56" fill="${C.vino}">?</text>`,
})[tipo];
const TIA = { peinado: 'chongo', piel: '#E2A884', pelo: '#BDBDBD', saco: '#8E6BBF', sueter: true };
const P3 = { peinado: 'bob', piel: '#8D5A3B', pelo: '#1E1E1E', saco: '#E86F51', sueter: true };
const tarjeta = (x, y, w, h, bg, html, r = 0, sh = C.tinta) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border:4px solid ${C.tinta};border-radius:26px;box-shadow:7px 7px 0 ${sh};transform:rotate(${r}deg);overflow:hidden">${html}</div>`;
const num = (n, bg) => `<div class="let" style="position:absolute;left:18px;top:14px;width:62px;height:62px;border-radius:50%;background:${bg};border:4px solid ${C.tinta};font-size:44px;line-height:54px;color:${C.tinta}">${n}</div>`;
const mini = (o, x, y, w) => `<div style="position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px">${lic(o)}</div>`;
const piezas = [
['01-no-es-exagerar', `<div class="p" style="background:#F59AC8">
${LET(90, 96, `NO ES EXAGERAR`, C.tinta)}${LET(210, 80, `QUERER ENTENDER<br>${marca2('LO QUE FIRMAS.', C.vino, '#FFE6F1')}`, C.tinta)}
${sombra(200, 1170, 680)}
${M(230, 620, 380, { ...P3, izq: 'papel', der: 'lupa', cara: 'sospecha' })}
${M(520, 630, 370, { izq: 'cintura', der: 'pulgar', cara: 'guino', fx: ['chispas'] })}
<div class="g ab" style="left:770px;top:560px;font-size:46px;transform:rotate(7deg)">eso se llama<br>cuidarte ✨</div>
${logo(C.tinta)}${grano}</div>`],
['02-tu-historia', `<div class="p" style="background:#FFF1E6">
${LET(90, 90, `TU HISTORIA MERECE<br>${marca2('SER ESCUCHADA', '#5BA88C', '#FFF1E6')}`, C.tinta)}${LET(320, 76, `COMPLETA.`, C.tinta)}
${sombra(150, 1160, 800)}${sofa(130, 790, 820, C.vino)}
${M(250, 650, 330, { ...P2, izq: 'abajo', der: 'palma', cara: 'sonrie', piernas: 'sentada' })}
${M(530, 660, 320, { izq: 'abajo', der: 'barbilla', cara: 'tierna', piernas: 'sentada' })}
${burbuja(110, 450, 330, 'y entonces me dijo que…', 36, 'abajo-izq')}
<div class="g ab" style="left:700px;top:470px;font-size:42px;color:${C.vino};transform:rotate(6deg)">(sin prisa,<br>te escucho)</div>
${logo('#b89a8c')}${grano}</div>`],
['03-tia', `<div class="p" style="background:#6E8CF0">
${LET(80, 80, `YO EXPLICÁNDOLE A MI TÍA<br>QUE ${marca2('“DE PALABRA”', '#FFD23F', C.tinta)}<br>TAMBIÉN PUEDE CONTAR:`, '#FFF8EC')}
${sombra(180, 1170, 720)}
${M(170, 600, 390, { izq: 'cintura', der: 'megafono', cara: 'grito' })}
${M(560, 620, 380, { ...TIA, izq: 'cintura', der: 'cafe', cara: 'sospecha' })}
${burbuja(600, 470, 380, 'mmm… ¿y eso dónde lo leíste?', 34, 'abajo-izq')}
<div class="g ab" style="left:80px;top:1180px;width:920px;font-size:34px;color:#FFF8EC;text-align:center">un acuerdo de palabra muchas veces sí obliga… lo difícil es probarlo 📲</div>
${logo('#dfe6ff', 26)}${grano}</div>`],
['04-expectativa', `<div class="p" style="background:#FFF6EA">
${LET(70, 74, `IR CON ABOGADA:`, C.tinta)}
${tarjeta(60, 190, 470, 960, '#3C3C46', `<div class="let" style="position:absolute;top:28px;left:0;right:0;font-size:48px;color:#ddd">LO QUE IMAGINAS</div>
${mini({ ...P3, izq: 'mejilla', der: 'mejilla', cara: 'shock', fx: ['sudor'] }, 110, 330, 240)}
<div style="position:absolute;left:30px;right:30px;top:580px;height:150px;background:#2A2A30;border:4px solid #111;border-radius:8px"></div>
<div style="position:absolute;left:330px;top:520px;font-size:70px;transform:rotate(-20deg)">🔨</div>
<div class="g" style="position:absolute;left:0;right:0;top:800px;text-align:center;font-size:40px;color:#ddd">palabras raras,<br>miedo y prisa 😰</div>`, -1.5)}
${tarjeta(550, 190, 470, 960, '#FFE3CF', `<div class="let" style="position:absolute;top:28px;left:0;right:0;font-size:48px;color:${C.vino}">LO QUE ES</div>
${mini({ izq: 'abajo', der: 'cafe', cara: 'sonrie', piernas: 'sentada' }, 30, 330, 220)}${mini({ ...P3, izq: 'abajo', der: 'cafe', cara: 'feliz', piernas: 'sentada' }, 220, 330, 220)}
<div style="position:absolute;left:40px;right:40px;top:640px;height:26px;background:#C98A4B;border:4px solid ${C.tinta};border-radius:8px"></div>
<div class="g" style="position:absolute;left:0;right:0;top:800px;text-align:center;font-size:40px">café, plática y<br>palabras claras ☕</div>`, 1.5)}
${logo('#b89a8c')}${grano}</div>`],
['05-etapas-citatorio', `<div class="p" style="background:#DCEBD2">
${LET(70, 72, `LAS 3 ETAPAS DE RECIBIR<br>${marca2('UN CITATORIO:', '#165C47', '#DCEBD2')}`, '#165C47')}
${[[{ ...P2, izq: 'mejilla', der: 'papel', cara: 'grito', fx: ['sudor'] }, '1. pánico', '#F59AC8'], [{ ...P2, izq: 'boca', der: 'cel', cara: 'preocupa' }, '2. buscar en internet a las 2 a.m.', '#FFD23F'], [{ ...P2, izq: 'cintura', der: 'cel', cara: 'feliz', fx: ['chispas'] }, '3. preguntar a una abogada y respirar', '#FFF8EC']].map(([o, t, bg], i) => tarjeta(60 + i * 330, 300 + (i % 2) * 40, 300, 720, bg, `${mini(o, 40, 40, 220)}<div class="g" style="position:absolute;left:14px;right:14px;top:400px;text-align:center;font-size:40px;line-height:1.02">${t}</div>`, [-2, 1.5, -1][i], '#165C47')).join('')}
<div class="g ab" style="left:80px;top:1110px;width:920px;text-align:center;font-size:40px;color:#165C47">tip: puedes saltarte la etapa 2 😉</div>
${logo('#5c7f6a')}${grano}</div>`],
['06-penal-civil-familiar', `<div class="p" style="background:#FFF6EA">
${LET(70, 80, `¿PENAL, CIVIL O FAMILIAR?`, C.tinta)}${LET(170, 46, `(no te preocupes, yo te digo cuál es)`, '#8f867a')}
${[['PENAL', '🛡️', 'Cuando hay un posible <b>delito</b>: denuncias, citatorios del Ministerio Público, detenciones.', C.anil], ['CIVIL', '📜', '<b>Contratos, deudas, rentas, terrenos</b> y herencias.', '#B5781C'], ['FAMILIAR', '🏠', '<b>Divorcio, pensión, custodia</b> y convivencias.', C.vino]].map(([t, e, d, c], i) => tarjeta(70, 280 + i * 250, 640, 220, '#fff', `<div style="position:absolute;left:0;top:0;bottom:0;width:150px;background:${c};display:flex;align-items:center;justify-content:center;font-size:80px">${e}</div><div style="position:absolute;left:180px;right:20px;top:18px"><div class="let" style="text-align:left;font-size:50px;color:${c}">${t}</div><div style="font-family:Inter;font-size:27px;line-height:1.28">${d}</div></div>`, [-1, 1, -0.5][i])).join('')}
${M(730, 560, 300, { izq: 'cintura', der: 'senala', cara: 'guino' }, 'transform:scaleX(-1)')}
${logo()}${grano}</div>`],
['07-denuncia-demanda', `<div class="p" style="background:#F2B632">
${LET(80, 80, `NO ES LO MISMO:`, C.vino)}
${tarjeta(70, 220, 940, 330, '#FFF8EC', `${mini({ ...P3, izq: 'cintura', der: 'megafono', cara: 'enojada' }, 20, 30, 190)}<div style="position:absolute;left:250px;right:30px;top:36px"><div class="let" style="text-align:left;font-size:70px;color:${C.anil}">DENUNCIA</div><div style="font-family:Inter;font-size:32px;line-height:1.3">Le avisas a la autoridad (el <b>Ministerio Público</b>) de un posible <b>delito</b>.</div></div>`, -1)}
${tarjeta(70, 600, 940, 330, '#FFF8EC', `${mini({ ...P2, izq: 'cintura', der: 'papel', cara: 'orgullo' }, 20, 30, 190)}<div style="position:absolute;left:250px;right:30px;top:36px"><div class="let" style="text-align:left;font-size:70px;color:${C.vino}">DEMANDA</div><div style="font-family:Inter;font-size:32px;line-height:1.3">Le pides a un <b>juez</b> que resuelva un conflicto: una deuda, una pensión, un contrato.</div></div>`, 1)}
${M(780, 900, 230, { izq: 'abajo', der: 'pulgar', cara: 'feliz' })}
<div class="g ab" style="left:110px;top:1000px;font-size:46px;color:${C.vino};transform:rotate(-4deg)">¿cuál es la tuya?<br>cuéntamelo 👇</div>
${logo(C.vino)}${grano}</div>`],
['08-senales', `<div class="p" style="background:#165C47">
${LET(80, 84, `ES MOMENTO DE<br>${marca2('PREGUNTAR', '#F59AC8', C.tinta)} SI…`, '#F7E7C6')}
<div class="ab" style="left:70px;top:360px;width:640px">
${[['⏰', 'te piden firmar con prisa'], ['📩', 'te llegó un papel oficial'], ['😤', 'te dicen “te voy a demandar”'], ['📅', 'hay una fecha límite cerca']].map(([e, t], i) => `<div style="display:flex;gap:20px;align-items:center;margin-bottom:34px;transform:rotate(${[-1.5, 1, -1, 1.5][i]}deg)"><div style="flex:none;width:100px;height:100px;border-radius:50%;background:#F7E7C6;border:4px solid ${C.tinta};display:flex;align-items:center;justify-content:center;font-size:52px">${e}</div><div class="g" style="font-size:56px;color:#F7E7C6;line-height:1">${t}</div></div>`).join('')}</div>
${M(680, 560, 340, { izq: 'cintura', der: 'alto', cara: 'ceja' })}
<div class="g ab" style="left:80px;top:1130px;width:920px;text-align:center;font-size:40px;color:#9cc5b4">mejor antes que después 💛</div>
${logo('#9cc5b4')}${grano}</div>`],
['09-escalera', `<div class="p" style="background:#FFE3CF">
${LET(90, 96, `PEDIR AYUDA`, C.tinta)}${LET(210, 96, `${marca2('TAMBIÉN ES VALENTÍA.', C.vino, '#FFE3CF')}`, C.tinta)}
<svg class="ab" style="left:80px;top:760px" width="920" height="420"><g filter="url(#lapiz)" ${L} stroke-width="5">${[0, 1, 2, 3].map(i => `<rect x="${i * 220}" y="${300 - i * 90}" width="${920 - i * 220}" height="${120 + i * 90}" fill="${['#FFF8EC', '#F7E7C6', '#F2D7B5', '#EBC79C'][i]}"/><path d="M${i * 220 + 30} ${330 - i * 90} h120 M${i * 220 + 30} ${356 - i * 90} h90" stroke="#c9b9a0" stroke-width="5"/>`).join('')}</g></svg>
${M(90, 690, 300, { ...P3, izq: 'cintura', der: 'arriba', cara: 'sonrie' })}
${M(700, 400, 300, { izq: 'cintura', der: 'hombro', cara: 'feliz', fx: ['chispas'] }, 'transform:scaleX(-1)')}
<div class="g ab" style="left:420px;top:560px;font-size:44px;color:${C.vino};transform:rotate(-6deg)">paso a paso,<br>yo te acompaño</div>
${logo('#b89a8c', 30)}${grano}</div>`],
['10-siguiente-paso', `<div class="p" style="background:#2F5FE0">
${LET(90, 82, `HOY NO TIENES QUE<br>RESOLVERLO TODO.`, '#FFF8EC')}${LET(300, 82, `SOLO ${marca2('EL SIGUIENTE PASO.', '#FFD23F', C.tinta)}`, '#FFF8EC')}
<svg class="ab" style="left:0;top:500px" width="1080" height="760"><path d="M120 700 C300 620 200 420 480 400 S860 280 900 80" fill="none" stroke="#FFF8EC" stroke-width="10" stroke-dasharray="4 34" stroke-linecap="round"/></svg>
${M(140, 760, 300, { ...P2, izq: 'cintura', der: 'arriba', cara: 'feliz', piernas: 'corre' })}
<div class="ab" style="left:760px;top:520px;width:220px;height:130px;background:#FFD23F;border:4px solid ${C.tinta};border-radius:14px;transform:rotate(5deg);display:flex;align-items:center;justify-content:center" ><span class="let" style="font-size:50px">PASO 1 →</span></div>
<div class="ab" style="left:860px;top:650px;width:12px;height:160px;background:#7a5a3a;border:3px solid ${C.tinta}"></div>
<div class="g ab" style="left:560px;top:880px;font-size:44px;color:#FFF8EC;transform:rotate(-5deg)">el paso 1 es<br>contarlo 💬</div>
${logo('#c9d6ff')}${grano}</div>`],
['11-como-funciona', `<div class="p" style="background:#FFF1E6">
${LET(70, 84, `ASÍ FUNCIONA ${marca2('AMPARA', C.vino, '#FFF1E6')}`, C.tinta)}
${[['1', 'Me cuentas tu caso con tus palabras', { ...P3, izq: 'cintura', der: 'cel', cara: 'sonrie' }, '#F59AC8'], ['2', 'Platicamos por videollamada', { izq: 'cintura', der: 'saluda', cara: 'feliz' }, '#FFD23F'], ['3', 'Te llevas tu resumen por escrito', { ...P3, izq: 'carpeta', der: 'carpeta', cara: 'enamora' }, '#9ED3B7']].map(([n, t, o, bg], i) => tarjeta(70, 230 + i * 300, 940, 270, '#fff', `${num(n, bg)}${mini(o, 760, 20, 160)}<div class="g" style="position:absolute;left:110px;top:70px;width:620px;font-size:52px;line-height:1.02">${t}</div>`, [-1, 1, -0.7][i])).join('')}
<div class="ab" style="left:70px;right:70px;top:1150px;text-align:center;font-family:Inter;font-weight:700;font-size:30px;color:${C.vino}">Primera consulta $199 · cédula verificable</div>
${logo('#b89a8c', 30)}${grano}</div>`],
['12-propositos-2027', `<div class="p" style="background:${C.vino}">${papelPicado(['#F59AC8', '#F2B632', '#5BA88C', '#6E8CF0', '#FFF8EC'])}
${LET(250, 92, `PROPÓSITOS 2027`, '#FFF4D6')}
<div class="ab" style="left:90px;top:410px;width:620px;background:#FFF8EC;border:4px solid ${C.tinta};border-radius:20px;padding:26px 30px;transform:rotate(-2deg);box-shadow:8px 8px 0 #F2B632;background-image:repeating-linear-gradient(transparent 0 66px,#e9d9c4 66px 69px)">
${['leer antes de firmar', 'guardar mis recibos', 'pedir todo por escrito', 'pensar en mi testamento', 'preguntar a tiempo'].map(t => `<div class="g" style="font-size:46px;line-height:69px">☑ ${t}</div>`).join('')}</div>
${M(700, 640, 330, { izq: 'cintura', der: 'pluma', cara: 'guino', fx: ['chispas'] })}
<div class="g ab" style="left:120px;top:1000px;font-size:42px;color:#FFF4D6;transform:rotate(-3deg)">guarda esto para enero 📌</div>
${logo('#e6c9c4')}${grano}</div>`],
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
