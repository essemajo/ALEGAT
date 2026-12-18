// v14 — Laboratorio de estilos: el mismo meme en 4 estilos + memes nuevos en el estilo combinado
const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs');
const { P } = require('./familia.cjs');
const { estrella4, saguaro, nube, flor, nochebuena } = require('./reel13.cjs');
const OUT = '/home/user/alegato/marca/instagram/v14/';
const W = 1080, H = 1350;

const defs = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<filter id="gou" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="12"/></filter>
<filter id="crayon" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="3" result="g"/><feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 1.9" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
<filter id="mancha"><feTurbulence type="fractalNoise" baseFrequency=".004" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  1.4 0 0 0 -.55"/></filter>
<filter id="pincel"><feTurbulence type="fractalNoise" baseFrequency=".012 .09" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.9 .62"/></filter>
<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .16 0"/></filter>
</defs></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Amatic+SC:wght@700&family=Cinzel:wght@600&family=Patrick+Hand+SC&family=Bricolage+Grotesque:wght@600;800&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden}.ab{position:absolute}
.cv{font-family:Caveat;font-weight:700;line-height:1}.am{font-family:'Amatic SC';font-weight:700;letter-spacing:.06em}.ph{font-family:'Patrick Hand SC';letter-spacing:.03em}.br{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.01em}
</style>`;
const textura = (fuerte = 1) => `<svg class="ab" style="inset:0;z-index:8;mix-blend-mode:soft-light;opacity:${.65 * fuerte};pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#mancha)"/></svg>
<svg class="ab" style="inset:0;z-index:8;mix-blend-mode:overlay;opacity:${.45 * fuerte};pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#pincel)"/></svg>
<svg class="ab" style="inset:0;z-index:8;mix-blend-mode:multiply;pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const escena = (inner, f = 'gou', z = 0) => `<svg class="ab" style="inset:0;z-index:${z}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g filter="url(#${f})">${inner}</g></svg>`;
const CH = (x, y, w, o, extra = '') => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:3;${extra}">${lic(o)}</div>`;
const per = (k, cambios = {}) => k === 'monita' ? { ...cambios } : { ...P[k].o, ...cambios };
const marca = (c = '#6B1E2E', b = 34) => `<div class="ab" style="left:0;right:0;bottom:${b}px;text-align:center;z-index:9;color:${c};font-family:Cinzel;font-weight:600;letter-spacing:.22em;font-size:22px">AMPARA</div>`;
const cuadros = (c = '#D6283A', t = 26) => `repeating-linear-gradient(0deg,${c}55 0 ${t}px,transparent ${t}px ${t * 2}px),repeating-linear-gradient(90deg,${c}55 0 ${t}px,#fff ${t}px ${t * 2}px)`;
const resalta = (txt, c = '#F2C14E') => `<span style="background:linear-gradient(transparent 55%,${c}cc 55%,${c}cc 90%,transparent 90%);padding:0 6px">${txt}</span>`;

// ---------------- escenas pintadas reutilizables ----------------
const cieloCampo = (cielo = ['#5FA8E8', '#9FD0F5'], campo = '#F2C94C') => `<defs><linearGradient id="cc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cielo[0]}"/><stop offset="1" stop-color="${cielo[1]}"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#cc)"/>${nube(120, 640, 1.5, '#fff', .95)}${nube(960, 760, 1.6, '#fff', .9)}${nube(560, 900, 1.0, '#fff', .8)}
  <path d="M0 960 Q260 900 540 940 T${W} 920 V${H} H0Z" fill="#7FB069"/><path d="M0 1010 Q300 960 620 1000 T${W} 990 V${H} H0Z" fill="${campo}"/>
  ${Array.from({ length: 120 }, (_, i) => { const x = (i * 97) % W, y = 1030 + ((i * 53) % 300); return `<circle cx="${x}" cy="${y}" r="${5 + (i % 4)}" fill="${i % 3 ? '#F7DE6A' : '#E8B93A'}"/>`; }).join('')}`;
const sala = (pared = '#F6E3CC', raya = '#EFCFB0', piso = '#B9774E') => `<rect width="${W}" height="${H}" fill="${pared}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 96}" y="0" width="44" height="1000" fill="${raya}" opacity=".8"/>`).join('')}
  <rect x="0" y="1000" width="${W}" height="350" fill="${piso}"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${1040 + i * 55}H${W}" stroke="#00000018" stroke-width="5"/>`).join('')}`;
const sillon = (x, y, w, c = '#8A5A44') => `<rect x="${x}" y="${y}" width="${w}" height="150" rx="40" fill="${c}"/><rect x="${x + 30}" y="${y + 90}" width="${w - 60}" height="110" rx="26" fill="${c}"/><rect x="${x - 20}" y="${y + 70}" width="70" height="150" rx="30" fill="${c}"/><rect x="${x + w - 50}" y="${y + 70}" width="70" height="150" rx="30" fill="${c}"/><path d="M${x + 40} ${y + 110} H${x + w - 40}" stroke="#00000022" stroke-width="6"/>`;
const arbolNav = (cx, top, h) => [[0, .38], [.25, .62], [.5, .86], [.72, 1.05]].map(([a, b], i) => { const y1 = top + h * a, y2 = top + h * (a + .36); const w = h * .26 * b; return `<path d="M${cx} ${y1}Q${cx - w * .3} ${(y1 + y2) / 2} ${cx - w} ${y2}Q${cx} ${y2 + 26} ${cx + w} ${y2}Q${cx + w * .3} ${(y1 + y2) / 2} ${cx} ${y1}Z" fill="${['#2F6B4F', '#2A6148', '#255842', '#1F4E3A'][i]}"/>`; }).join('') + Array.from({ length: 22 }, (_, i) => `<circle cx="${cx + Math.sin(i * 2.3) * (30 + i * 6)}" cy="${top + 80 + i * (h - 120) / 22}" r="10" fill="${['#F2C14E', '#E9667A', '#7FB2E5', '#9ED3B7'][i % 4]}"/>`).join('') + estrella4(cx, top, 46, '#F2C14E');
const latas = (x, y) => `<ellipse cx="${x}" cy="${y + 150}" rx="150" ry="34" fill="#1F4E8C"/><rect x="${x - 150}" y="${y + 40}" width="300" height="110" fill="#2B5FA8"/><ellipse cx="${x}" cy="${y + 40}" rx="150" ry="34" fill="#3A74C4"/><path d="M${x - 150} ${y + 70} q150 30 300 0" stroke="#F2C14E" stroke-width="8" fill="none"/><text x="${x}" y="${y + 128}" text-anchor="middle" font-family="Caveat" font-weight="700" font-size="40" fill="#F6E3CC">galletas</text>
  ${[-90, -40, 10, 60].map((dx, i) => `<rect x="${x + dx}" y="${y - 50 + (i % 2) * 14}" width="70" height="92" rx="4" fill="${['#FFFDF6', '#F7E7C6', '#FFFDF6', '#EAF2E3'][i]}" transform="rotate(${-12 + i * 8} ${x + dx + 35} ${y})"/>`).join('')}`;
const papelMonstruo = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 h220 l40 40 v300 h-260 z" fill="#FFFDF6" stroke="#2A2420" stroke-width="7"/><path d="M220 0 v40 h40" fill="none" stroke="#2A2420" stroke-width="7"/>
  ${Array.from({ length: 10 }, (_, i) => `<path d="M24 ${150 + i * 17} h${200 - (i % 3) * 30}" stroke="#9a8f84" stroke-width="3"/>`).join('')}
  <circle cx="80" cy="80" r="26" fill="#fff" stroke="#2A2420" stroke-width="6"/><circle cx="170" cy="80" r="26" fill="#fff" stroke="#2A2420" stroke-width="6"/><circle cx="88" cy="86" r="10" fill="#2A2420"/><circle cx="162" cy="86" r="10" fill="#2A2420"/>
  <path d="M50 44 l50 18 M200 44 l-50 18" stroke="#2A2420" stroke-width="8" stroke-linecap="round"/><path d="M70 128 q55 -26 110 0" stroke="#2A2420" stroke-width="7" fill="none"/><path d="M84 122 l8 12 l8 -14 l8 14 l8 -14 l8 14 l8 -14 l8 14 l8 -12" stroke="#2A2420" stroke-width="4" fill="#fff"/></g>`;

// ---------------- contenido de cada meme ----------------
const M = {
  testamento: {
    cta: 'etiqueta a la tía 👀',
    setup: 'La tía: «¿Testamento? No hace falta, aquí todos nos llevamos bien»',
    punch: 'La familia en el trámite de intestado:',
    dato: 'Sin testamento, tu familia tiene que hacer un trámite de intestado. Con testamento, dejas claro lo que quieres.',
    antes: [['tia', { cara: 'feliz', der: 'cafe', izq: 'abajo' }]],
    despues: [['mama', { cara: 'enojada', der: 'senala', izq: 'cintura', fx: ['enojo'] }], ['vale', { cara: 'grito', izq: 'mejilla', der: 'mejilla', fx: ['sudor'] }], ['ana', { cara: 'sospecha', izq: 'cruzado', der: 'cruzado' }], ['abuela', { cara: 'harta', der: 'cafe', izq: 'abajo' }]],
  },
  cobrador: {
    cta: 'mándaselo a quien lo necesite 💛',
    setup: 'El cobrador a las 11 de la noche: «Si no paga hoy, va a ir a la cárcel»',
    punch: 'Yo, con el artículo 17 de la Constitución:',
    dato: 'Nadie va a la cárcel por una deuda puramente civil (art. 17 constitucional). La deuda sigue y te pueden demandar, pero amenazarte no se vale: queja en el REDECO de la CONDUSEF.',
    despues: [['monita', { cara: 'orgullo', lentes: true, izq: 'cintura', der: 'papel', fx: ['chispas'] }]],
  },
  diciembre: {
    cta: 'guárdalo para el 24 🎄',
    setup: 'Mamá y papá: «El 24 contigo y el 31 conmigo»',
    punch: 'Sofi: «¿Y eso dónde quedó escrito?»',
    dato: 'Si el convenio no dice nada de las fiestas, pónganlo por escrito. Así nadie se queda esperando en la puerta.',
    despues: [['nina', { cara: 'sospecha', izq: 'cruzado', der: 'cruzado' }]],
  },
  caja: {
    cta: 'etiqueta a tu Doña Chayo 📦',
    setup: 'Doña Chayo guardando cada recibo en la caja de galletas desde 1987',
    punch: 'Ella sabía.',
    dato: 'Recibos, escrituras, actas y pagos: guárdalos. En un problema legal, lo que puedes probar vale oro.',
    despues: [['abuela', { cara: 'orgullo', izq: 'cintura', der: 'pulgar', fx: ['chispas'] }]],
  },
  firmita: {
    cta: 'guárdalo antes de firmar 📌',
    setup: 'Vale: «Nomás es una firmita, ¿no?»',
    punch: 'La letra chiquita:',
    dato: 'Antes de firmar: que no haya espacios en blanco, montos con número y letra, y pide tu copia firmada.',
    despues: [['vale', { cara: 'shock', izq: 'mejilla', der: 'pluma', fx: ['sudor'] }]],
  },
  pension: {
    cta: 'compártelo con una mamá 🎀',
    setup: 'Te dicen: «Firma aquí y ya no te pido nada de pensión»',
    punch: 'Mia, 1 año:',
    dato: 'La pensión es un derecho de tus hijos y no se renuncia. Antes de firmar un convenio, que lo revise una abogada.',
    despues: [['bebe', { cara: 'ceja', izq: 'cintura', der: 'cintura' }]],
  },
};

// =================== ESTILO A · meme clásico (colores planos, texto arriba) ===================
const estiloA = (k, fondo = '#FFD84D') => { const m = M[k]; const gente = m.despues; const n = gente.length; const w = n > 1 ? 250 : 420;
  return `<div class="p" style="background:#fff">
  <div class="ab br" style="left:56px;right:56px;top:60px;font-size:50px;line-height:1.12;color:#111">${m.setup}</div>
  <div class="ab" style="left:0;right:0;top:360px;bottom:0;background:${fondo}"></div>
  <div class="ab br" style="left:56px;top:400px;z-index:4;font-size:44px;background:#fff;border:5px solid #111;border-radius:22px;padding:10px 22px;box-shadow:6px 6px 0 #111;transform:rotate(-2deg)">${m.punch}</div>
  ${k === 'firmita' ? escena(papelMonstruo(600, 600, 1.1), 'lapiz', 2) : ''}${k === 'caja' ? escena(latas(760, 840), 'lapiz', 2) : ''}
  ${gente.map(([p, o], i) => CH(n > 1 ? 30 + i * 255 : (k === 'firmita' || k === 'caja' ? 90 : 330), n > 1 ? 560 : 500, w, per(p, o))).join('')}
  <div class="ab" style="left:40px;right:40px;bottom:80px;z-index:5;background:#111;color:#fff;border-radius:26px;padding:18px 26px;font:600 28px/1.3 'Bricolage Grotesque'">💡 ${m.dato}</div>
  ${marca('#111', 30)}</div>`; };

// =================== ESTILO B · cielo grande pintado (escena pequeña, frase en el cielo) ===================
const estiloB = (k) => { const m = M[k]; const gente = m.despues; const n = gente.length; const w = n > 1 ? 150 : 210;
  return `<div class="p">${escena(cieloCampo())}
  <div class="ab am" style="left:120px;right:120px;top:120px;text-align:center;font-size:58px;line-height:1.15;color:#1E3557;z-index:5">${m.setup.toUpperCase()}</div>
  <div class="ab am" style="left:120px;right:120px;top:${m.setup.length > 50 ? 470 : 380}px;text-align:center;font-size:62px;color:#7A1F2E;z-index:5">${m.punch.toUpperCase()}</div>
  ${k === 'caja' ? escena(latas(700, 900), 'gou', 2) : ''}${k === 'firmita' ? escena(papelMonstruo(640, 760, .7), 'gou', 2) : ''}
  ${gente.map(([p, o], i) => CH(n > 1 ? 200 + i * 170 : 430, n > 1 ? 840 : 770, w, per(p, o))).join('')}
  <div class="ab am" style="left:110px;right:110px;bottom:90px;text-align:center;font-size:34px;line-height:1.2;color:#3A2A20;z-index:5;background:rgba(255,253,246,.8);border-radius:18px;padding:14px 20px">${m.dato.toUpperCase()}</div>
  ${textura(.8)}${marca('#3A2A20', 34)}</div>`; };

// =================== ESTILO C · crayón y cuadritos (líneas sencillas, mayúsculas a mano) ===================
const estiloC = (k) => { const m = M[k]; const gente = m.despues; const n = gente.length; const w = n > 1 ? 230 : 360;
  return `<div class="p" style="background:#F8F1E4">
  <div class="ab" style="left:0;right:0;top:0;height:70px;background:${cuadros('#D6283A', 22)}"></div>
  <div class="ab ph" style="left:70px;right:70px;top:120px;font-size:54px;line-height:1.12;color:#2B3F7A;text-align:center;filter:url(#crayon)">${m.setup.toUpperCase()}</div>
  <div class="ab ph" style="left:70px;right:70px;top:${m.setup.length > 50 ? 400 : 330}px;font-size:58px;color:#C8283A;text-align:center;filter:url(#crayon)">${resalta(m.punch.toUpperCase(), '#F2C14E')}</div>
  <div class="ab" style="inset:0;filter:url(#crayon) saturate(1.15)">${k === 'caja' ? escena(latas(780, 820), 'lapiz', 2) : ''}${k === 'firmita' ? escena(papelMonstruo(620, 600, .95), 'lapiz', 2) : ''}
  ${gente.map(([p, o], i) => CH(n > 1 ? 70 + i * 240 : (k === 'firmita' || k === 'caja' ? 110 : 360), n > 1 ? 560 : 520, w, per(p, o))).join('')}</div>
  <div class="ab ph" style="left:70px;right:70px;bottom:80px;font-size:34px;line-height:1.2;color:#2A2420;text-align:center;border:5px solid #2B3F7A;border-radius:30px 18px 34px 20px;padding:18px 24px;background:#FFFDF6;filter:url(#crayon)">${m.dato.toUpperCase()}</div>
  ${textura(.5)}${marca('#2B3F7A', 30)}</div>`; };

// =================== ESTILO D · combinado (escena pintada + estructura de meme + dato en nota de cuadritos) ===================
const fondoD = {
  testamento: () => escena(sala() + sillon(90, 820, 900)),
  cobrador: () => escena(`<defs><linearGradient id="noche" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#18204A"/><stop offset="1" stop-color="#5B4A7A"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#noche)"/>${Array.from({ length: 40 }, (_, i) => estrella4((i * 137) % W, 60 + (i * 71) % 600, 5 + i % 7)).join('')}<circle cx="880" cy="520" r="80" fill="#F7E7BE"/><path d="M0 980 Q300 920 600 960 T${W} 950 V${H} H0Z" fill="#3A3157"/>${saguaro(130, 1040, 300)}${saguaro(960, 1020, 230)}<path d="M0 1060 Q400 1020 ${W} 1050 V${H} H0Z" fill="#6E5266"/>`),
  diciembre: () => escena(sala('#F6E3CC', '#F0CFB0') + arbolNav(250, 520, 560) + `<rect x="760" y="560" width="190" height="230" rx="10" fill="#7A5034"/><rect x="775" y="575" width="160" height="200" fill="#FBEFE0"/>${nochebuena(855, 670, 46)}`),
  caja: () => escena(sala('#EAF0E2', '#DDE7D2', '#A9764E') + `<rect x="560" y="920" width="460" height="40" rx="10" fill="#7A5034"/>` + latas(790, 760)),
  firmita: () => escena(sala('#F3E6F0', '#E9D3E4', '#B98A62') + `<rect x="0" y="960" width="${W}" height="60" fill="#946A47"/>` + papelMonstruo(600, 560, 1.05)),
  pension: () => escena(cieloCampo(['#F2A9B8', '#FCE1C8'], '#F7D07A')),
};
const estiloD = (k, MM = M) => { const m = MM[k]; const gente = m.despues; const n = gente.length; const w = n > 1 ? 240 : 380;
  const xs = n > 1 ? gente.map((_, i) => 40 + i * 250) : [k === 'firmita' || k === 'caja' ? 110 : 350];
  return `<div class="p">${(fondoD[m.fondo || k])()}
  <div class="ab ph" style="left:50px;right:50px;top:56px;z-index:6;font-size:44px;line-height:1.15;color:#2A2420;background:#FFFDF6;padding:22px 30px;transform:rotate(-1.2deg);box-shadow:0 6px 0 rgba(0,0,0,.12);clip-path:polygon(0 4%,3% 0,20% 3%,40% 0,60% 4%,80% 0,100% 3%,99% 50%,100% 97%,80% 100%,60% 96%,40% 100%,20% 97%,0 100%,1% 50%)">${m.setup.toUpperCase()}</div>
  <div class="ab cv" style="left:50px;right:50px;top:${m.setup.length > 50 ? 330 : 270}px;z-index:6;font-size:${k === 'caja' ? 110 : 78}px;color:${k === 'cobrador' ? '#FFE9B0' : '#6B1E2E'};text-align:center;text-shadow:0 0 18px ${k === 'cobrador' ? '#18204A' : '#FFF6E8'},0 0 30px ${k === 'cobrador' ? '#18204A' : '#FFF6E8'}">${m.punch}</div>
  ${gente.map(([p, o, x, y, ww], i) => CH(x ?? xs[i], y ?? (n > 1 ? 600 : (k === 'pension' ? 560 : 520)), ww ?? w, per(p, o))).join('')}
  <div class="ab" style="left:60px;right:60px;bottom:74px;z-index:6;background:${cuadros('#D6283A', 12)};padding:14px;transform:rotate(.8deg);box-shadow:0 8px 0 rgba(0,0,0,.12)"><div class="cv" style="font-size:40px;line-height:1.12;color:#2A2420;background:#FFFDF6;padding:14px 22px">💡 ${m.dato}</div></div>
  <div class="ab ph" style="right:50px;bottom:${m.dato.length > 120 ? 330 : 290}px;z-index:7;font-size:30px;color:#fff;background:#6B1E2E;border-radius:40px;padding:10px 24px;transform:rotate(-4deg);box-shadow:4px 4px 0 #2A2420">${m.cta}</div>
  ${textura(.9)}${marca(k === 'cobrador' ? '#FFE9B0' : '#6B1E2E', 30)}</div>`; };


// ===== v15: la monita como protagonista; los demás solo cuando la historia los necesita =====
const MON = {
  testamento: { fondo: 'testamento', cta: 'etiqueta a la tía 👀', setup: 'La tía: «¿Testamento? No hace falta, aquí todos nos llevamos bien»', punch: 'La monita, que ya vio mil intestados:', dato: M.testamento.dato,
    despues: [['tia', { cara: 'feliz', izq: 'abajo', der: 'palma' }, 60, 640, 230], ['monita', { cara: 'sorbe', izq: 'cintura', der: 'cafe', fx: ['pregunta'] }, 380, 470, 420]] },
  cobrador: { ...M.cobrador, punch: 'La monita, con el artículo 17 de la Constitución:' },
  diciembre: { fondo: 'diciembre', cta: 'guárdalo para el 24 🎄', setup: 'Mamá y papá: «El 24 contigo y el 31 conmigo»', punch: 'La monita: «¿Y eso dónde quedó escrito?»', dato: M.diciembre.dato,
    despues: [['monita', { cara: 'sospecha', izq: 'cruzado', der: 'cruzado' }, 430, 480, 420], ['nina', { cara: 'tierna', izq: 'abajo', der: 'abajo' }, 830, 740, 150]] },
  caja: { fondo: 'caja', cta: 'etiqueta a tu abuela 📦', setup: 'Tu abuela guardando cada recibo en una caja de galletas desde 1987', punch: 'La monita: «Ella sabía.»', dato: M.caja.dato,
    despues: [['monita', { cara: 'orgullo', izq: 'aplaude', der: 'aplaude', fx: ['chispas'] }, 50, 470, 400], ['abuela', { cara: 'feliz', izq: 'abajo', der: 'pulgar' }, 460, 720, 150]] },
  firmita: { fondo: 'firmita', cta: 'guárdalo antes de firmar 📌', setup: 'Tú: «Nomás es una firmita, ¿no?»', punch: 'La monita viendo la letra chiquita:', dato: M.firmita.dato,
    despues: [['monita', { cara: 'shock', izq: 'mejilla', der: 'lupa', fx: ['sudor'] }, 90, 480, 420]] },
  pension: { fondo: 'pension', cta: 'compártelo con una mamá 🎀', setup: 'Te dicen: «Firma aquí y ya no te pido nada de pensión»', punch: 'La monita: «Alto. Ese derecho es de tus hijos.»', dato: M.pension.dato,
    despues: [['monita', { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] }, 330, 480, 420], ['bebe', { cara: 'tierna', izq: 'abajo', der: 'abajo' }, 780, 770, 140]] },
};
const PIEZAS15 = Object.keys(MON).map(k => [`monita-${k}`, estiloD(k, MON)]);

const PIEZAS = [
  ['A-testamento', estiloA('testamento', '#FFD84D')], ['B-testamento', estiloB('testamento')], ['C-testamento', estiloC('testamento')], ['D-testamento', estiloD('testamento')],
  ['A-cobrador', estiloA('cobrador', '#8FD3F5')], ['B-cobrador', estiloB('cobrador')], ['C-cobrador', estiloC('cobrador')], ['D-cobrador', estiloD('cobrador')],
  ['D-diciembre', estiloD('diciembre')], ['D-caja-de-galletas', estiloD('caja')], ['D-firmita', estiloD('firmita')], ['D-pension', estiloD('pension')],
];
module.exports = { PIEZAS, PIEZAS15 };
if (require.main === module) (async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const LISTA = process.argv[2] === 'v15' ? PIEZAS15 : PIEZAS; const DEST = process.argv[2] === 'v15' ? OUT.replace('v14', 'v15') : OUT; require('fs').mkdirSync(DEST, { recursive: true });
  for (const [n, html] of LISTA) {
    if (process.argv[2] && process.argv[2] !== 'v15' && !n.startsWith(process.argv[2])) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${html}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${DEST}${n}.png` }); console.log(n);
  }
  await b.close();
})();
