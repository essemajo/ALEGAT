const { chromium } = require('playwright');
const { lic, C, L } = require('./monita2.cjs');
const out = '/home/user/alegato/marca/instagram/v11/';
const marca = (l, o) => `<svg viewBox="0 0 120 120" width="100%" height="100%"><path d="M58.2 14 L60.6 14 L31.61 97.5 Q30.9 101.5 35.5 101.5 L39.5 101.5 L39.5 103.5 L19.5 103.5 L19.5 101.5 L24 101.5 Q28.6 101.5 29.21 97.5 Z" fill="${l}"/><path d="M58.2 14 L63 14 L90.35 97.5 Q91.2 101.5 96 101.5 L101 101.5 L101 103.5 L74 103.5 L74 101.5 L76.5 101.5 Q80 101.5 80.56 97.5 Z" fill="${l}"/><g fill="${o}"><path d="M60.6 4.4 L62.8 7.6 L60.6 10.8 L58.4 7.6 Z"/><rect x="12" y="59.3" width="96" height="1.8"/><path d="M7 81.9 Q8 88.8 17 89.1 Q26 88.8 27 81.9 Z M93 81.9 Q94 88.8 103 89.1 Q112 88.8 113 81.9 Z"/></g><g stroke="${o}" fill="none" stroke-width=".8"><path d="M17 61 L7.4 81 M17 61 L26.6 81 M103 61 L93.4 81 M103 61 L112.6 81 M5.6 81 H28.4 M91.6 81 H114.4"/></g></svg>`;
const logo = (c = '#8f867a', b = 46) => `<div style="position:absolute;left:0;right:0;bottom:${b}px;display:flex;justify-content:center;align-items:center;gap:10px;color:${c};opacity:.9;z-index:5"><div style="width:44px;height:44px">${marca(c, c)}</div><span style="font-family:Cinzel;font-weight:600;letter-spacing:.16em;font-size:24px">AMPARA</span></div>`;
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .09 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Patrick+Hand+SC&family=Instrument+Serif:ital@1&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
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
const KID = { peinado: 'chongo', piel: '#8D5A3B', pelo: '#1E1E1E', saco: '#F2A541', sueter: true };
const pag = (n, c, swipe = false) => `<div class="g ab" style="right:60px;top:50px;font-size:38px;color:${c};opacity:.85">${n}/3${swipe ? ' · desliza →' : ''}</div>`;
const cta = (y, txt, bg, c) => `<div class="ab g" style="left:90px;right:90px;top:${y}px;text-align:center;font-size:40px;background:${bg};color:${c};border:4px solid ${C.tinta};border-radius:999px;padding:12px 20px;transform:rotate(-1deg)">${txt}</div>`;
const items = (x, y, w, arr, size, color) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px">${arr.map(([e, t], i) => `<div style="display:flex;gap:18px;align-items:flex-start;margin-bottom:26px"><div style="flex:none;width:76px;height:76px;border-radius:50%;background:#fff;border:4px solid ${C.tinta};display:flex;align-items:center;justify-content:center;font-size:40px;transform:rotate(${[-4, 3, -2, 4][i % 4]}deg)">${e}</div><div style="font-family:Inter;font-weight:500;font-size:${size}px;line-height:1.28;color:${color};padding-top:6px">${t}</div></div>`).join('')}</div>`;
const cama = `<svg class="ab" style="left:120px;top:760px" width="840" height="460" viewBox="0 0 840 460"><g filter="url(#lapiz)" ${L} stroke-width="5"><rect x="40" y="0" width="760" height="260" rx="40" fill="#5D4A8A"/><rect x="0" y="230" width="840" height="170" rx="24" fill="#EDE3F7"/><path d="M60 400 v40 M780 400 v40" stroke-width="12"/></g></svg>`;
const cobija = `<svg class="ab" style="left:110px;top:950px" width="860" height="200"><g filter="url(#lapiz)" ${L} stroke-width="5"><path d="M10 40 Q430 -10 850 40 L850 190 L10 190 Z" fill="#9C8BD0"/><path d="M60 80 h120 M300 70 h140 M560 80 h120" stroke="#EDE3F7" stroke-width="8" stroke-linecap="round"/></g></svg>`;
const piezas = [
// ---------- POST 1: DEUDAS ----------
['1a-deudas-gancho', `<div class="p" style="background:#1F2A5C">${pag(1, '#c9d6ff', true)}
${Array.from({ length: 18 }, (_, i) => `<div class="ab" style="left:${(i * 173) % 1040}px;top:${(i * 89) % 300 + 330}px;color:#F4E6B0;font-size:${i % 3 ? 16 : 26}px">✦</div>`).join('')}
${LET(110, 84, `SI TE AMENAZAN CON<br>${marca2('CÁRCEL', '#F59AC8', C.tinta)} POR UNA DEUDA…`, '#FFF8EC')}
${cama}${M(370, 640, 340, { ...P3, izq: 'abajo', der: 'cel', cara: 'preocupa', fx: ['sudor'], piernas: 'sentada' })}${cobija}
<div class="ab" style="left:600px;top:470px;width:410px;background:#fff;border:4px solid ${C.tinta};border-radius:20px;padding:16px 20px;font-family:Inter;font-size:25px;line-height:1.25;transform:rotate(3deg);box-shadow:6px 6px 0 #F59AC8"><b>⚠️ Cobranza · 2:47 a.m.</b><br>“Si no paga HOY procederemos penalmente y irá a la cárcel.”</div>
<div class="g ab" style="left:90px;top:520px;font-size:44px;color:#F4E6B0;transform:rotate(-6deg)">lee esto<br>antes de<br>entrar en pánico 👉</div>
${logo('#c9d6ff', 26)}${grano}</div>`],
['1b-deudas-dato', `<div class="p" style="background:#FFF6EA">${pag(2, '#8f867a')}
${LET(90, 66, `NADIE PUEDE METERTE A LA CÁRCEL<br>${marca2('POR UNA DEUDA CIVIL.', C.vino, '#FFF6EA')}`, C.tinta)}
<div class="ab" style="left:80px;right:80px;top:300px;background:#fff;border:4px solid ${C.tinta};border-radius:22px;box-shadow:8px 8px 0 #F2B632;padding:22px 30px;transform:rotate(-1deg)"><div style="font-family:'Instrument Serif',serif;font-style:italic;font-size:46px;line-height:1.1;color:${C.vino}">“Nadie puede ser aprisionado por deudas de carácter puramente civil.”</div><div class="g" style="font-size:32px;margin-top:8px">— Constitución, artículo 17</div></div>
${items(80, 600, 660, [['🚫', 'Un despacho de cobranza <b>no puede detenerte</b> ni meterte a la cárcel.'], ['⚖️', 'Ojo: la deuda <b>no desaparece</b>. Pueden demandarte o pedir un embargo, siempre ante un juez.'], ['⚠️', 'El <b>fraude</b> o <b>no pagar la pensión</b> son otra cosa: ahí sí puede haber delito.']], 35, C.tinta)}
${M(740, 820, 280, { izq: 'cintura', der: 'senala', cara: 'ceja' }, 'transform:scaleX(-1)')}
${logo()}${grano}</div>`],
['1c-deudas-abrazo', `<div class="p" style="background:#165C47">${pag(3, '#9cc5b4')}
${LET(110, 96, `DEBER NO TE HACE<br>${marca2('MALA PERSONA.', '#F59AC8', C.tinta)}`, '#F7E7C6')}
${sombra(230, 1050, 620)}
${M(260, 520, 350, { ...P3, izq: 'abajo', der: 'cel', cara: 'llora' })}
${M(460, 510, 350, { izq: 'abajo', der: 'hombro', cara: 'tierna', tilt: -6 }, 'transform:scaleX(-1)')}
<div class="g ab" style="left:90px;top:1010px;width:900px;text-align:center;font-size:40px;color:#F7E7C6;line-height:1.1">respira · ordena tus papeles · si te amenazan, queja en el REDECO de la CONDUSEF</div>
${cta(1130, '📩 mándaselo a quien está pasando por esto', '#F7E7C6', C.tinta)}
${logo('#9cc5b4', 24)}${grano}</div>`],
// ---------- POST 2: DETENCIÓN ----------
['2a-detencion-gancho', `<div class="p" style="background:#F59AC8">${pag(1, C.tinta, true)}
${LET(110, 100, `¿TE PUEDEN DETENER<br>${marca2('ASÍ NOMÁS?', C.tinta, '#F59AC8')}`, C.tinta)}
${sombra(200, 1150, 680)}
${M(200, 560, 400, { ...P2, izq: 'mejilla', der: 'mejilla', cara: 'shock', fx: ['sudor'] })}
${M(520, 570, 390, { izq: 'cintura', der: 'alto', cara: 'ceja' })}
<div class="sticker" style="position:absolute;left:640px;top:440px;font-family:Gaegu;font-weight:700;font-size:48px;background:#fff;border:4px solid ${C.tinta};border-radius:18px;padding:6px 22px;box-shadow:6px 6px 0 ${C.tinta};transform:rotate(5deg)">spoiler: no 🙅</div>
${logo(C.tinta, 26)}${grano}</div>`],
['2b-detencion-dato', `<div class="p" style="background:#2B3F7A">${pag(2, '#c9d6ff')}
${LET(100, 86, `SOLO EN ${marca2('3 CASOS:', '#FFD23F', C.tinta)}`, '#FFF8EC')}
${[['1', 'Con orden de un juez.', 'Escrita y por un delito concreto.'], ['2', 'En flagrancia.', 'Si te sorprenden en el momento de cometer un delito, o justo después.'], ['3', 'Caso urgente.', 'Lo ordena el Ministerio Público, solo en delitos graves y con requisitos estrictos.']].map(([n, t, d], i) => `<div class="ab" style="left:80px;right:80px;top:${270 + i * 250}px;background:#FFF8EC;border:4px solid ${C.tinta};border-radius:24px;box-shadow:7px 7px 0 #FFD23F;padding:22px 26px 22px 120px;transform:rotate(${[-1, 1, -0.5][i]}deg)"><div class="let" style="position:absolute;left:24px;top:22px;width:72px;height:72px;border-radius:50%;background:#FFD23F;border:4px solid ${C.tinta};font-size:48px;line-height:62px">${n}</div><div class="let" style="text-align:left;font-size:52px;color:${C.anil}">${t}</div><div style="font-family:Inter;font-size:29px;line-height:1.28">${d}</div></div>`).join('')}
<div class="g ab" style="left:80px;top:1060px;width:920px;text-align:center;font-size:36px;color:#c9d6ff">Constitución, artículo 16</div>
${logo('#c9d6ff', 30)}${grano}</div>`],
['2c-detencion-abrazo', `<div class="p" style="background:#FFF1E6">${pag(3, '#8f867a')}
${LET(90, 86, `Y SI PASA, ${marca2('RECUERDA:', C.vino, '#FFF1E6')}`, C.tinta)}
${items(80, 250, 600, [['🤐', 'Tienes derecho a <b>guardar silencio</b>.'], ['🧑‍⚖️', 'Tienes derecho a <b>una defensa</b> desde la detención.'], ['📞', 'Puedes <b>avisar</b> a alguien de confianza.'], ['❓', 'Te deben decir <b>por qué</b> te detienen.']], 32, C.tinta)}
${M(700, 300, 320, { izq: 'abajo', der: 'saluda', cara: 'tierna', fx: ['corazones'] })}
${LET(880, 64, `NO TIENES QUE ENFRENTARLO<br>${marca2('SIN NADIE.', '#5BA88C', '#FFF1E6')}`, C.tinta)}
${cta(1110, '📌 guárdalo: ojalá nunca lo necesites', '#F2B632', C.tinta)}
${logo('#b89a8c', 24)}${grano}</div>`],
// ---------- POST 3: PENSIÓN ----------
['3a-pension-gancho', `<div class="p" style="background:#FFE3CF">${pag(1, '#8f867a', true)}
<div class="ab" style="left:600px;top:560px;width:380px;height:380px;border-radius:50%;background:#FFB46B"></div>
${LET(100, 76, `PARA TI, QUE SACAS ADELANTE<br>A TUS HIJAS E HIJOS<br>${marca2('SIN APOYO…', C.vino, '#FFE3CF')}`, C.tinta)}
${sombra(220, 1160, 640)}
${M(250, 560, 410, { ...P3, izq: 'abajo', der: 'mano', cara: 'cansada' })}
${M(560, 820, 230, { ...KID, izq: 'mano', der: 'arriba', cara: 'feliz' })}
<div class="g ab" style="left:740px;top:600px;font-size:44px;color:${C.vino};transform:rotate(6deg)">esto es<br>para ti 💛</div>
${logo('#b89a8c', 26)}${grano}</div>`],
['3b-pension-dato', `<div class="p" style="background:#FFF6EA">${pag(2, '#8f867a')}
${LET(100, 96, `LA PENSIÓN ${marca2('NO ES UN FAVOR.', C.vino, '#FFF6EA')}`, C.tinta)}
${items(80, 340, 660, [['👧', 'Es un <b>derecho de tus hijas e hijos</b>, no un regalo para ti.'], ['💍', 'Se debe <b>estén casados o no</b> sus papás.'], ['🍲', 'Cubre <b>comida, ropa, casa, salud y escuela</b>.'], ['⚠️', 'No pagarla sin causa justificada <b>puede ser delito</b> (en Sonora, Código Penal, art. 232).']], 37, C.tinta)}
${M(740, 800, 290, { izq: 'cintura', der: 'megafono', cara: 'orgullo' }, 'transform:scaleX(-1)')}
${logo()}${grano}</div>`],
['3c-pension-abrazo', `<div class="p" style="background:${C.vino}">${pag(3, '#e6c9c4')}
${LET(90, 76, `PEDIR LO QUE LES<br>CORRESPONDE<br>NO ES PELEAR.`, '#FFF4D6')}${LET(345, 100, `${marca2('ES CUIDARLOS.', '#F2B632', C.vino)}`, '#FFF4D6')}
${sombra(170, 1060, 740)}
${M(150, 600, 340, { izq: 'abajo', der: 'hombro', cara: 'feliz' })}
${M(390, 600, 340, { ...P3, izq: 'abajo', der: 'mano', cara: 'sonrie' })}
${M(640, 800, 200, { ...KID, izq: 'mano', der: 'abajo', cara: 'tierna' })}
${cta(1110, '💛 mándaselo a esa persona fuerte que conoces', '#FFF4D6', C.vino)}
${logo('#e6c9c4', 24)}${grano}</div>`],
// ---------- POST 4: FIRMA ----------
['4a-firma-gancho', `<div class="p" style="background:#F2B632">${pag(1, C.tinta, true)}
${LET(100, 92, `TU FIRMA ES BÁSICAMENTE<br>${marca2('UN SUPERPODER', C.vino, '#FFF4D6')}`, C.tinta)}
<div class="ab" style="left:240px;top:470px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,#FFF4D6 0%,rgba(255,244,214,.4) 50%,transparent 70%)"></div>
<svg class="ab" style="left:330px;top:640px" width="420" height="520"><path d="M120 20 Q210 0 300 20 L400 500 Q210 470 20 500 Z" fill="${C.rojo}" stroke="${C.tinta}" stroke-width="5"/></svg>
${M(330, 520, 420, { izq: 'cintura', der: 'pluma', cara: 'orgullo', lentes: true, fx: ['chispas'] })}
<div class="g ab" style="left:80px;top:1130px;width:920px;text-align:center;font-size:46px">(úsalo con responsabilidad 😌)</div>
${logo(C.tinta, 26)}${grano}</div>`],
['4b-firma-dato', `<div class="p" style="background:#FFF6EA">${pag(2, '#8f867a')}
${LET(100, 82, `ANTES DE FIRMAR<br>${marca2('CUALQUIER COSA:', '#5BA88C', '#FFF6EA')}`, C.tinta)}
${items(80, 340, 680, [['📖', '<b>Léelo completo</b>, anexos y letra chiquita incluidos.'], ['✏️', '<b>Nunca en blanco.</b> Si hay espacios vacíos, táchalos con una raya.'], ['📄', '<b>Pide tu copia</b> firmada por todas las partes.'], ['❓', 'Si una palabra no la entiendes, <b>pregunta antes</b>.']], 37, C.tinta)}
${M(760, 640, 270, { izq: 'cintura', der: 'lupa', cara: 'sospecha' })}
${logo()}${grano}</div>`],
['4c-firma-cierre', `<div class="p" style="background:#F59AC8">${pag(3, C.tinta)}
${LET(110, 100, `NO ES DESCONFIANZA.`, C.tinta)}${LET(250, 110, `${marca2('ES AMOR PROPIO.', C.vino, '#FFE6F1')}`, C.tinta)}
${sombra(200, 1060, 680)}
${M(210, 540, 370, { ...P2, izq: 'carpeta', der: 'carpeta', cara: 'enamora', fx: ['corazones'] })}
${M(520, 560, 350, { izq: 'aplaude', der: 'aplaude', cara: 'risa' })}
${cta(1110, '👀 etiqueta a quien firma todo sin leer', '#FFF8EC', C.tinta)}
${logo(C.tinta, 24)}${grano}</div>`],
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
