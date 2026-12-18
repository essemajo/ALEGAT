// v13 — Reels ilustrados "tipo pintura": escenas suaves, lettering a mano y movimiento lento.
const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const { lic, C } = require('./monita3.cjs');
const OUT = '/home/user/alegato/marca/instagram/v13/';
const W = 1080, H = 1920;

// ---------- filtros: bordes pintados, manchas de acuarela y grano de papel ----------
const defs = `<svg width="0" height="0" style="position:absolute"><defs>
<filter id="lapiz"><feTurbulence id="turb" type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter>
<filter id="gou" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="7"/><feDisplacementMap in="SourceGraphic" scale="12"/></filter>
<filter id="suave"><feGaussianBlur stdDeviation="18"/></filter>
<filter id="mancha"><feTurbulence type="fractalNoise" baseFrequency=".0035" numOctaves="4" seed="11"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .45  0 0 0 0 .4  1.4 0 0 0 -.55"/></filter>
<filter id="pincel"><feTurbulence type="fractalNoise" baseFrequency=".012 .09" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -.9 .62"/></filter>
<filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .16 0"/></filter>
</defs></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Amatic+SC:wght@700&family=Cinzel:wght@600&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden}.ab{position:absolute}
.cv{font-family:Caveat;font-weight:700;line-height:.98;text-align:center}.am{font-family:'Amatic SC';font-weight:700;letter-spacing:.08em;text-align:center}
</style>`;
// capas de textura que van encima de la escena
const texturas = `<svg class="ab" style="inset:0;mix-blend-mode:soft-light;opacity:.7;pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#mancha)"/></svg>
<svg class="ab" style="inset:0;mix-blend-mode:overlay;opacity:.5;pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#pincel)"/></svg>
<svg class="ab" style="inset:0;mix-blend-mode:multiply;pointer-events:none" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;

// ---------- piezas de dibujo ----------
const svg = (inner, z = 0, f = 'gou') => `<svg class="ab" style="inset:0;z-index:${z}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><g filter="url(#${f})">${inner}</g></svg>`;
const estrella4 = (x, y, r, c = '#FFF3D0') => `<path d="M${x} ${y - r}Q${x + r * .18} ${y - r * .18} ${x + r} ${y}Q${x + r * .18} ${y + r * .18} ${x} ${y + r}Q${x - r * .18} ${y + r * .18} ${x - r} ${y}Q${x - r * .18} ${y - r * .18} ${x} ${y - r}Z" fill="${c}"/>`;
const tw = (inner, f, ph) => `<g data-m="tw,${f},${ph}">${inner}</g>`;
const rnd = (() => { let s = 42; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
const saguaro = (x, y, h, c = '#2E4A3C', l = '#3F6150') => { const w = h * .17; return `<g>
<path d="M${x - w * 1.9} ${y - h * .42}v${-h * .18}a${w * .45} ${w * .45} 0 0 1 ${w * .9} 0v${h * .14}q0 ${w * .5} ${w * .6} ${w * .5}h${w * .7}v${w * .9}h${-w * 1.2}q${-w * 1} 0 ${-w * 1} ${-w}z" fill="${c}"/>
<path d="M${x + w * 1.9} ${y - h * .55}v${-h * .14}a${w * .45} ${w * .45} 0 0 0 ${-w * .9} 0v${h * .1}q0 ${w * .5} ${-w * .6} ${w * .5}h${-w * .7}v${w * .9}h${w * 1.2}q${w * 1} 0 ${w * 1} ${-w}z" fill="${c}"/>
<rect x="${x - w / 2}" y="${y - h}" width="${w}" height="${h}" rx="${w / 2}" fill="${c}"/>
<path d="M${x - w * .12} ${y - h * .95}V${y - 4}M${x + w * .2} ${y - h * .9}V${y - 4}" stroke="${l}" stroke-width="${w * .08}" stroke-linecap="round"/></g>`; };
const nube = (x, y, s, c = '#fff', o = 1) => `<g opacity="${o}" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="90" ry="34" fill="${c}"/><ellipse cx="-40" cy="-22" rx="46" ry="38" fill="${c}"/><ellipse cx="30" cy="-34" rx="56" ry="48" fill="${c}"/></g>`;
const gaviota = (x, y, s) => `<path d="M${x - 22 * s} ${y}q${11 * s} ${-12 * s} ${22 * s} 0q${11 * s} ${-12 * s} ${22 * s} 0" fill="none" stroke="#5A4060" stroke-width="${3.4 * s}" stroke-linecap="round"/>`;
const flor = (x, y, r, c, centro = '#F2C14E') => `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - r * .55}" rx="${r * .32}" ry="${r * .55}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .22}" fill="${centro}"/></g>`;
const nochebuena = (x, y, r) => `<g>${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<path d="M${x} ${y}q${r * .3} ${-r * .5} 0 ${-r * (i % 2 ? .8 : 1)}q${-r * .3} ${r * .5} 0 ${r * (i % 2 ? .8 : 1)}z" fill="${i % 2 ? '#B8222E' : '#D63443'}" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .12}" fill="#F2C14E"/></g>`;

// monita como capa HTML (entre el fondo y el frente)
const MON = (x, y, w, o, m = '', z = 2) => `<div class="ab" ${m ? `data-m="${m}"` : ''} style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform-origin:50% 100%">${lic(o)}</div>`;
// lettering que se "escribe" de izquierda a derecha
const LET = (s, e, y, size, html, color, cls = 'cv', extra = '') => `<div class="ab ${cls}" data-a="${s},${e},write" style="left:60px;width:960px;top:${y}px;font-size:${size}px;color:${color};z-index:6;${extra}">${html}</div>`;
const firma = (c = '#FFF3E0', b = 70, z = 7) => `<div class="ab" style="left:0;right:0;bottom:${b}px;text-align:center;z-index:${z};color:${c};font-family:Cinzel;font-weight:600;letter-spacing:.22em;font-size:24px;opacity:.85">AMPARA</div>`;

// ---------- motor de animación ----------
const motor = `<script>
const ease = p => 1 - Math.pow(1 - p, 3), cl = v => Math.max(0, Math.min(1, v));
window.setT = (t) => {
  document.getElementById('turb').setAttribute('seed', 1 + Math.floor(t * 6) % 4);
  document.querySelectorAll('[data-a]').forEach(el => {
    const [s, e, an] = el.dataset.a.split(','); const S = +s, E = +e; const vis = t >= S && t < E;
    el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const k = t - S;
    let o = cl((E - t) / .45);
    if (an === 'write') { const p = ease(cl(k / 1.3)); el.style.clipPath = 'inset(-20% ' + (100 - p * 100) + '% -20% -5%)'; el.style.transform = 'translateY(' + (1 - p) * 10 + 'px)'; }
    if (an === 'fade') o *= cl(k / .6);
    if (an === 'rise') { const p = ease(cl(k / .8)); o *= p; el.style.transform = 'translateY(' + (1 - p) * 40 + 'px)'; }
    el.style.opacity = o;
  });
  document.querySelectorAll('[data-m]').forEach(el => {
    const a = el.dataset.m.split(','); const ty = a[0]; const n = a.slice(1).map(Number); const svgEl = el instanceof SVGElement;
    let tr = '', op = null;
    if (ty === 'tw') op = .35 + .65 * (.5 + .5 * Math.sin(t * n[0] + n[1]));
    if (ty === 'sway') tr = svgEl ? 'rotate(' + Math.sin(t * n[0] + (n[4] || 0)) * n[1] + ' ' + n[2] + ' ' + n[3] + ')' : 'rotate(' + Math.sin(t * n[0] + (n[4] || 0)) * n[1] + 'deg)';
    if (ty === 'float') tr = 'translate(0' + (svgEl ? ' ' : 'px,') + (Math.sin(t * n[0] + (n[2] || 0)) * n[1]) + (svgEl ? ')' : 'px)');
    if (ty === 'wave') tr = 'translate(' + (Math.sin(t * n[0] + (n[2] || 0)) * n[1]) + (svgEl ? ' 0)' : 'px,0)');
    if (ty === 'cross') { const x = ((t * n[0] + n[1]) % n[2]) - 120; tr = 'translate(' + x + (svgEl ? ' ' : 'px,') + (Math.sin(t * 1.4 + n[1]) * 10) + (svgEl ? ')' : 'px)'); }
    if (ty === 'fall') { const y = ((n[1] + t * n[0]) % n[2]); tr = 'translate(0' + (svgEl ? ' ' : 'px,') + y + (svgEl ? ')' : 'px)'); }
    if (ty === 'steam') { const p = ((t * .45 + n[0]) % 1); tr = 'translate(' + Math.sin(p * 6 + n[0] * 9) * 8 + (svgEl ? ' ' : 'px,') + (-p * 120) + (svgEl ? ')' : 'px)'); op = Math.sin(p * Math.PI) * .7; }
    if (ty === 'shoot') { const p = cl((t - n[0]) / .9); tr = 'translate(' + p * -520 + (svgEl ? ' ' : 'px,') + p * 260 + (svgEl ? ')' : 'px)'); op = p > 0 && p < 1 ? Math.sin(p * Math.PI) : 0; }
    if (ty === 'zoom') tr = 'scale(' + (1 + t * n[0]) + ')';
    if (svgEl) { if (tr) el.setAttribute('transform', tr); } else if (tr) el.style.transform = tr;
    if (op !== null) el.style.opacity = op;
  });
};
</script>`;

// =====================================================================
// 1) DESIERTO DE NOCHE — "No tienes que resolverlo todo esta noche"
// =====================================================================
const r1 = (() => {
  const estrellas = Array.from({ length: 46 }, () => { const x = rnd() * W, y = 80 + rnd() * 820, r = 4 + rnd() * 9; return tw(estrella4(x, y, r), 1.5 + rnd() * 2.5, rnd() * 6); }).join('');
  const puntos = Array.from({ length: 90 }, () => `<circle cx="${rnd() * W}" cy="${60 + rnd() * 900}" r="${1 + rnd() * 2}" fill="#FFF3D0" opacity="${.4 + rnd() * .5}"/>`).join('');
  const fondo = `<defs><linearGradient id="cielo1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141B3C"/><stop offset=".45" stop-color="#2D3566"/><stop offset=".72" stop-color="#6B5A86"/><stop offset=".86" stop-color="#C98A8A"/></linearGradient>
  <radialGradient id="halo"><stop offset="0" stop-color="#FFF1C9" stop-opacity=".55"/><stop offset="1" stop-color="#FFF1C9" stop-opacity="0"/></radialGradient>
  <radialGradient id="luzV"><stop offset="0" stop-color="#FFD98A" stop-opacity=".8"/><stop offset="1" stop-color="#FFB45A" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#cielo1)"/>${puntos}${estrellas}
  <circle cx="820" cy="880" r="230" fill="url(#halo)"/><circle cx="820" cy="880" r="96" fill="#F7E7BE"/><circle cx="790" cy="860" r="16" fill="#E8D3A2" opacity=".7"/><circle cx="845" cy="910" r="11" fill="#E8D3A2" opacity=".6"/>
  <g data-m="shoot,3.2"><path d="M980 260l90 -40" stroke="#FFF3D0" stroke-width="5" stroke-linecap="round"/><circle cx="980" cy="260" r="6" fill="#fff"/></g>
  <path d="M0 1180 Q160 1060 330 1130 T640 1090 T1080 1120 V1400 H0Z" fill="#4A3F6B"/>
  <path d="M0 1270 Q220 1180 420 1240 T800 1210 T1080 1250 V1500 H0Z" fill="#3A3157"/>
  <path d="M0 1340 Q300 1300 560 1330 T1080 1320 V${H} H0Z" fill="#5B4660"/>
  <path d="M0 1520 Q340 1470 700 1510 T1080 1500 V${H} H0Z" fill="#6E5266"/>
  ${saguaro(150, 1360, 330)}${saguaro(930, 1330, 260)}${saguaro(560, 1300, 120, '#3A3157', '#4A3F6B')}
  <ellipse cx="640" cy="1420" rx="300" ry="160" fill="url(#luzV)"/>
  <rect x="430" y="1190" width="430" height="250" fill="#B9806A"/><rect x="410" y="1172" width="470" height="30" rx="6" fill="#8E5A4A"/>
  ${[450, 520, 590, 660, 730, 800, 860].map(x => `<rect x="${x}" y="1200" width="14" height="16" rx="3" fill="#6E4438"/>`).join('')}
  <rect x="490" y="1250" width="110" height="110" rx="10" fill="#FFD27A"/><path d="M545 1250v110M490 1305h110" stroke="#B9806A" stroke-width="8"/>
  <rect x="690" y="1260" width="120" height="180" rx="58" fill="#6E4438"/><circle cx="790" cy="1355" r="6" fill="#F2C14E"/>
  <path d="M410 1440h470" stroke="#7A4E40" stroke-width="10"/>
  ${[[260, 1520, 18, '#E9A3B6'], [300, 1545, 14, '#F2C14E'], [880, 1530, 16, '#E9A3B6']].map(([x, y, r, c]) => `<g data-m="sway,1.4,6,${x},${y + 40}">${flor(x, y, r, c)}<path d="M${x} ${y}v40" stroke="#4E6B52" stroke-width="4"/></g>`).join('')}`;
  return { dur: 11, html: `<div class="p" style="background:#141B3C">
  <div class="ab" data-m="zoom,.004" style="inset:0;transform-origin:50% 70%">${svg(fondo)}
  ${MON(250, 1150, 200, { izq: 'abajo', der: 'cafe', cara: 'tierna', piernas: 'sentada' }, 'sway,1.2,1.5')}</div>
  <svg class="ab" style="left:0;top:0;z-index:3" width="${W}" height="${H}"><g data-m="steam,0"><path d="M372 1290q-8 -14 0 -28t0 -28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g><g data-m="steam,.5"><path d="M386 1292q-8 -14 0 -28t0 -28" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g></svg>
  ${LET(.2, 11, 150, 84, 'hoy ampara te dice:', '#F6D9A8', 'am')}
  ${LET(1.0, 5.6, 280, 104, 'No tienes que<br>resolverlo todo<br>esta noche.', '#FFF6E4')}
  ${LET(5.6, 11, 280, 92, 'Guarda ese papel,<br>respira…<br><span style="color:#F6D9A8">y mañana lo leemos<br>con calma.</span>', '#FFF6E4')}
  ${LET(7.6, 11, 690, 50, '✦ si trae fecha, anótala hoy ✦', '#F6D9A8', 'cv', 'opacity:.95')}
  ${texturas}${firma('#F6D9A8', 70)}</div>` };
})();

// =====================================================================
// 2) LLUVIA EN LA VENTANA — "Leer antes de firmar también es amor propio"
// =====================================================================
const r2 = (() => {
  const gotas = Array.from({ length: 70 }, () => { const x = 140 + rnd() * 560, y0 = rnd() * 700, v = 260 + rnd() * 260, l = 14 + rnd() * 26; return `<g data-m="fall,${v},${y0},700"><path d="M${x} ${560}l-3 ${l}" stroke="#DCE8F2" stroke-width="3" stroke-linecap="round" opacity=".75"/></g>`; }).join('');
  const atras = `<defs><linearGradient id="afuera" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FA4B8"/><stop offset="1" stop-color="#5E7590"/></linearGradient>
  <radialGradient id="lampara"><stop offset="0" stop-color="#FFE2A6" stop-opacity=".8"/><stop offset="1" stop-color="#FFE2A6" stop-opacity="0"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="#E9C9A8"/>
  ${Array.from({ length: 14 }, (_, i) => `<rect x="${i * 80}" y="0" width="40" height="1350" fill="#E2BD99" opacity=".7"/>`).join('')}
  <circle cx="900" cy="640" r="330" fill="url(#lampara)"/>
  <rect x="120" y="560" width="600" height="700" rx="18" fill="url(#afuera)"/>
  ${nube(300, 640, 1.2, '#A9BACB')}${nube(560, 700, 1.0, '#9CB0C4')}
  <path d="M120 1080 Q260 980 420 1040 T720 1010 V1260 H120Z" fill="#4F6A7E"/>
  ${[[200, 1120], [300, 1100], [420, 1130], [560, 1090], [650, 1120]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#FFD98A" opacity=".8"/>`).join('')}
  <g clip-path="inset(0)">${gotas}</g>
  <rect x="120" y="560" width="600" height="700" rx="18" fill="none" stroke="#8B5E3C" stroke-width="30"/><path d="M420 560v700M120 910h600" stroke="#8B5E3C" stroke-width="18"/>
  <rect x="90" y="1250" width="660" height="40" rx="8" fill="#7A5034"/>
  <path d="M600 1250q-10 -60 20 -110M640 1250q10 -70 -20 -130M620 1250q30 -50 60 -80" stroke="#5C8A5E" stroke-width="16" stroke-linecap="round" fill="none"/>
  <path d="M575 1250h110l-12 -70h-86z" fill="#C96F4A" transform="translate(0 70) scale(1 -1) translate(0 -2570)"/>
  <rect x="770" y="650" width="250" height="280" rx="10" fill="#FFF8EC" transform="rotate(4 895 790)"/>`;
  const frente = `<path d="M0 1380 H${W} V${H} H0Z" fill="#B98A62"/><path d="M0 1380 H${W}" stroke="#946A47" stroke-width="16"/>
  ${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${1470 + i * 80} Q540 ${1450 + i * 80} ${W} ${1475 + i * 80}" stroke="#A97B55" stroke-width="5" fill="none" opacity=".6"/>`).join('')}
  <g transform="rotate(-6 640 1470)"><rect x="520" y="1400" width="250" height="320" rx="8" fill="#FFFDF6"/>${Array.from({ length: 9 }, (_, i) => `<path d="M548 ${1445 + i * 28}h${150 + (i % 3) * 20}" stroke="#B9AFA0" stroke-width="5" stroke-linecap="round"/>`).join('')}<path d="M560 1690q30 -26 50 0t50 -6" stroke="#2B3F7A" stroke-width="5" fill="none"/></g>
  <rect x="800" y="1480" width="16" height="150" rx="6" fill="#2B3F7A" transform="rotate(30 808 1555)"/>
  <rect x="200" y="1430" width="120" height="130" rx="20" fill="#E8DDCF"/><path d="M320 1460q50 0 50 40t-50 40" stroke="#E8DDCF" stroke-width="16" fill="none"/><ellipse cx="260" cy="1434" rx="56" ry="12" fill="#8B5A3C"/>`;
  return { dur: 11, html: `<div class="p" style="background:#E9C9A8">
  <div class="ab" data-m="zoom,.003" style="inset:0;transform-origin:50% 60%">${svg(atras)}
  ${MON(360, 960, 330, { izq: 'barbilla', der: 'lupa', cara: 'piensa' }, 'sway,1.1,1.2')}
  ${svg(frente, 3)}
  <svg class="ab" style="left:0;top:0;z-index:4" width="${W}" height="${H}">${[0, .33, .66].map((p, i) => `<g data-m="steam,${p}"><path d="M${240 + i * 20} 1420q-10 -16 0 -32t0 -32" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`).join('')}</svg></div>
  <div class="ab cv" data-a="0,11,fade" style="left:790px;top:700px;width:220px;font-size:44px;color:#6B1E2E;z-index:6;transform:rotate(4deg);line-height:1.05">antes<br>de firmar ✍️</div>
  ${LET(.2, 5.4, 130, 98, 'Leer antes de firmar<br><span style="color:#6B1E2E">también es amor propio.</span>', '#3A2A20')}
  ${LET(5.4, 11, 110, 66, '<span style="color:#6B1E2E">Antes de firmar, revisa:</span>', '#3A2A20')}
  ${['✔ que no haya espacios en blanco', '✔ montos y fechas, con número y letra', '✔ que te den tu copia firmada', '✔ ¿algo no se entiende? se pregunta'].map((t, i) => `<div class="ab cv" data-a="${5.9 + i * .7},11,rise" style="left:80px;width:920px;top:${200 + i * 82}px;font-size:56px;color:#3A2A20;text-align:left;z-index:6">${t}</div>`).join('')}
  ${texturas}${firma('#6B1E2E', 60)}</div>` };
})();

// =====================================================================
// 3) NAVIDAD EN CASA — "En diciembre también se vale pedir ayuda"
// =====================================================================
const r3 = (() => {
  const focos = ['#F2C14E', '#E9667A', '#7FB2E5', '#9ED3B7', '#F59A5B'];
  const arbol = (cx, top, h) => { let g = ''; const capas = [[.0, .38], [.25, .62], [.5, .86], [.72, 1.05]]; capas.forEach(([a, b], i) => { const y1 = top + h * a, y2 = top + h * (a + .36); const w = h * .26 * b; g += `<path d="M${cx} ${y1}Q${cx - w * .3} ${(y1 + y2) / 2} ${cx - w} ${y2}Q${cx} ${y2 + 26} ${cx + w} ${y2}Q${cx + w * .3} ${(y1 + y2) / 2} ${cx} ${y1}Z" fill="${['#2F6B4F', '#2A6148', '#255842', '#1F4E3A'][i]}"/>`; }); return g; };
  const luces = Array.from({ length: 38 }, (_, i) => { const p = rnd(); const y = 700 + p * 620; const half = 40 + p * 250; const x = 470 + (rnd() * 2 - 1) * half * .85; return tw(`<circle cx="${x}" cy="${y}" r="11" fill="${focos[i % 5]}"/><circle cx="${x}" cy="${y}" r="22" fill="${focos[i % 5]}" opacity=".3"/>`, 2 + rnd() * 3, rnd() * 6); }).join('');
  const picado = (y, cols) => `<g data-m="sway,1.1,1.2,540,${y - 30}"><path d="M-20 ${y - 30} Q540 ${y + 20} 1100 ${y - 30}" stroke="#7A5034" stroke-width="4" fill="none"/>${cols.map((c, i) => { const x = 40 + i * 130; const yy = y - 20 + Math.sin((i / (cols.length - 1)) * Math.PI) * 22; return `<path d="M${x} ${yy}h100v110l-12 14 -12 -14 -12 14 -12 -14 -12 14 -12 -14 -12 14 -16 -14z" fill="${c}"/><circle cx="${x + 50}" cy="${yy + 50}" r="16" fill="#FBEFE0" opacity=".85"/><path d="M${x + 22} ${yy + 86}h56" stroke="#FBEFE0" stroke-width="6" stroke-dasharray="8 6"/>`; }).join('')}</g>`;
  const fondo = `<rect width="${W}" height="${H}" fill="#F6E3CC"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 96}" y="0" width="44" height="1500" fill="#F0CFB0" opacity=".8"/>`).join('')}
  ${picado(70, ['#E9667A', '#F2C14E', '#7FB2E5', '#9ED3B7', '#C77DCB', '#F59A5B', '#E9667A', '#F2C14E'])}
  <rect x="0" y="1500" width="${W}" height="420" fill="#B9774E"/>${Array.from({ length: 7 }, (_, i) => `<path d="M0 ${1540 + i * 60}H${W}" stroke="#A3653F" stroke-width="5"/>`).join('')}
  <ellipse cx="560" cy="1620" rx="460" ry="110" fill="#7FA8C9"/><ellipse cx="560" cy="1620" rx="400" ry="88" fill="none" stroke="#FBEFE0" stroke-width="8" stroke-dasharray="20 14"/>
  <rect x="790" y="760" width="190" height="230" rx="10" fill="#7A5034"/><rect x="805" y="775" width="160" height="200" fill="#FBEFE0"/>${nochebuena(885, 860, 46)}<path d="M820 945h130" stroke="#6B1E2E" stroke-width="4"/>
  <rect x="452" y="1430" width="36" height="80" fill="#6E4A32"/><path d="M400 1500h140l-14 70h-112z" fill="#C96F4A"/>
  ${arbol(470, 560, 960)}`;
  const frente = `${luces}
  <g data-m="tw,2.2,0">${estrella4(470, 560, 62, '#F2C14E')}<circle cx="470" cy="560" r="90" fill="#F2C14E" opacity=".25"/></g>
  <rect x="180" y="1480" width="150" height="120" rx="8" fill="#E9667A"/><path d="M255 1480v120M180 1530h150" stroke="#F2C14E" stroke-width="14"/>
  <rect x="610" y="1500" width="120" height="100" rx="8" fill="#7FB2E5"/><path d="M670 1500v100M610 1545h120" stroke="#FBEFE0" stroke-width="12"/>
  ${nochebuena(110, 1470, 70)}<path d="M70 1520h80l-10 80h-60z" fill="#C96F4A"/>`;
  return { dur: 11, html: `<div class="p" style="background:#F6E3CC">
  <div class="ab" data-m="zoom,.003" style="inset:0;transform-origin:50% 65%">${svg(fondo)}${svg(frente, 2)}
  ${MON(690, 1080, 300, { izq: 'cintura', der: 'saluda', cara: 'feliz', fx: ['chispas'] }, 'sway,1.4,2', 3)}
  ${MON(280, 1330, 170, { izq: 'corazon', der: 'corazon', cara: 'tierna', peinado: 'chongo', piel: '#8D5A3B', saco: '#F2A541' }, 'float,2.4,5', 3)}</div>
  ${LET(.2, 5.6, 250, 92, 'En diciembre también<br><span style="color:#B8222E">se vale pedir ayuda.</span>', '#3A2A20', 'cv', 'text-shadow:0 0 18px #F6E3CC,0 0 30px #F6E3CC')}
  ${LET(5.6, 11, 230, 64, '¿Tus hijos convivirán<br>con su otro papá o mamá?', '#B8222E', 'cv', 'text-shadow:0 0 18px #F6E3CC,0 0 30px #F6E3CC')}
  <div class="ab cv" data-a="6.6,11,rise" style="left:110px;width:860px;top:390px;font-size:48px;line-height:1.08;color:#3A2A20;z-index:6;background:rgba(251,239,224,.92);border-radius:28px;padding:22px 28px;border:3px dashed #B8222E">Revisa qué dice el acuerdo sobre las fiestas.<br>Si no dice nada, <b>pónganlo por escrito</b><br>y así nadie se queda esperando. 🎁</div>
  ${texturas}${firma('#6B1E2E', 60)}</div>` };
})();

// =====================================================================
// 4) ATARDECER EN BAJA — "Un testamento es dejar un camino, no un pleito"
// =====================================================================
const r4 = (() => {
  const fondo = `<defs><linearGradient id="tarde" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7C6BB0"/><stop offset=".35" stop-color="#E58FA2"/><stop offset=".6" stop-color="#F7B27A"/><stop offset=".72" stop-color="#FCD9A0"/></linearGradient>
  <linearGradient id="mar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E7FB8"/><stop offset="1" stop-color="#3F5C8C"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#tarde)"/>
  <g data-m="wave,.25,30">${nube(200, 330, 1.3, '#F7C6CF', .85)}${nube(860, 470, 1.0, '#FBD3C0', .8)}</g>
  <circle cx="560" cy="1120" r="150" fill="#FFE6A8"/><circle cx="560" cy="1120" r="230" fill="#FFE6A8" opacity=".25"/>
  <rect x="0" y="1120" width="${W}" height="360" fill="url(#mar)"/>
  ${[0, 1, 2, 3, 4].map(i => `<g data-m="wave,${.8 + i * .2},${14 + i * 4},${i}"><path d="M${-60} ${1160 + i * 60} q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#FCD9A0" stroke-width="${5 - i * .5}" fill="none" opacity="${.75 - i * .1}"/></g>`).join('')}
  <path d="M480 1130h160l-30 16h-100z" fill="#FFE6A8" opacity=".6"/>
  <path d="M0 1440 Q300 1400 620 1450 T${W} 1430 V${H} H0Z" fill="#E9C08F"/>
  <path d="M0 1540 Q400 1500 760 1560 T${W} 1540 V${H} H0Z" fill="#DDAE7C"/>
  ${saguaro(940, 1520, 380, '#3F5A45', '#557558')}
  ${[[70, 1600, 20, '#F2C14E'], [130, 1630, 16, '#E58FA2']].map(([x, y, r, c]) => `<g data-m="sway,1.6,7,${x},${y + 40}">${flor(x, y, r, c, '#fff')}<path d="M${x} ${y}v40" stroke="#557558" stroke-width="4"/></g>`).join('')}
  ${[0, 1, 2].map(i => `<g data-m="cross,${60 + i * 18},${i * 300},1300">${gaviota(0, 520 + i * 90, 1.2 - i * .2)}</g>`).join('')}`;
  const banca = `<rect x="230" y="1530" width="540" height="34" rx="10" fill="#8B5E3C"/><rect x="250" y="1460" width="500" height="26" rx="10" fill="#8B5E3C"/><rect x="270" y="1560" width="24" height="110" fill="#6E4A32"/><rect x="706" y="1560" width="24" height="110" fill="#6E4A32"/>`;
  return { dur: 11.5, html: `<div class="p" style="background:#7C6BB0">
  <div class="ab" data-m="zoom,.003" style="inset:0;transform-origin:50% 70%">${svg(fondo)}
  ${MON(270, 1250, 280, { izq: 'abajo', der: 'mano', cara: 'tierna' }, 'sway,1,1.3', 2)}
  ${MON(520, 1262, 270, { izq: 'mano', der: 'abajo', cara: 'sonrie', peinado: 'chongo', pelo: '#BDBDBD', saco: '#8E6BBF' }, 'sway,1,1.3,1', 2)}
  </div>
  ${LET(.2, 4.4, 190, 96, 'Un testamento es dejarle<br>a tu familia <span style="color:#6B1E2E">un camino,</span><br>no un pleito.', '#3A2240', 'cv', 'text-shadow:0 0 22px rgba(252,217,160,.8)')}
  ${LET(4.4, 8.2, 200, 74, 'Sin testamento, tu familia<br>tendría que hacer un trámite<br>de <span style="color:#6B1E2E">intestado</span>, que suele<br>tardar y costar más.', '#3A2240', 'cv', 'text-shadow:0 0 22px rgba(252,217,160,.8)')}
  ${LET(8.2, 11.5, 200, 78, 'En Sonora, cada <span style="color:#6B1E2E">septiembre</span><br>es el Mes del Testamento:<br>hay descuentos. ✍️<br><span style="font-size:58px">Anótalo desde hoy.</span>', '#3A2240', 'cv', 'text-shadow:0 0 22px rgba(252,217,160,.8)')}
  ${texturas}${firma('#FFF3E0', 60)}</div>` };
})();

const REELS = { 'reel4-esta-noche': r1, 'reel5-amor-propio': r2, 'reel6-diciembre': r3, 'reel7-camino': r4 };
module.exports = { REELS, defs, css, texturas, svg, estrella4, tw, saguaro, nube, gaviota, flor, nochebuena, MON };

if (require.main === module) (async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  const FPS = 30; const soloCuadros = process.argv[3] === 'cuadros';
  for (const [n, { dur, html }] of Object.entries(REELS)) {
    if (process.argv[2] && process.argv[2] !== 'todos' && !n.startsWith(process.argv[2])) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${html}${motor}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
    if (soloCuadros) { for (const t of [2.5, 5.0, dur - 0.8]) { await p.evaluate(t => window.setT(t), t); await p.screenshot({ path: `chk13-${n}-${t}.jpg`, type: 'jpeg', quality: 80 }); } console.log(n, 'cuadros'); continue; }
    const dir = `frames13_${n}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    const N = Math.round(dur * FPS);
    for (let f = 0; f < N; f++) { await p.evaluate(t => window.setT(t), f / FPS); await p.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90 }); }
    execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.jpg -c:v libx264 -preset medium -crf 21 -pix_fmt yuv420p -movflags +faststart ${OUT}${n}.mp4`);
    // portada (para la cuadrícula de Reels) = un cuadro con la frase principal completa
    await p.evaluate(t => window.setT(t), 3.2); await p.screenshot({ path: `${OUT}${n}-portada.png` });
    console.log(n, N, 'frames');
  }
  await b.close();
})();
