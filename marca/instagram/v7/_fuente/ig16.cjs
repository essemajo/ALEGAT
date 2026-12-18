// v16 — Memes de la monita: estilo de los primeros (fondo sólido, letra grande, comentario a mano) con colores vivos y dibujitos
const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs');
const { doo, logo } = require('./comun12.cjs');
const OUT = '/home/user/alegato/marca/instagram/v16/';
const W = 1080, H = 1350, T = '#2A2420', VINO = '#6B1E2E';
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .1 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:wght@700;800&family=Instrument+Serif:ital@1&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden}.ab{position:absolute}
.br{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.015em;line-height:1.08}.is{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;letter-spacing:0}.g{font-family:Gaegu;font-weight:700}
</style>`;
const grano = `<svg class="ab" style="inset:0;z-index:9;pointer-events:none;mix-blend-mode:multiply" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const MON = (x, y, w, o) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:3">${lic(o)}</div>`;
const pill = (t, bg, c, borde = T) => `<span style="display:inline-block;font:700 24px Inter;letter-spacing:.06em;padding:8px 18px;border-radius:30px;background:${bg};color:${c};border:3px solid ${borde};margin-right:10px">${t}</span>`;
const lata = `<svg class="ab" style="left:660px;top:720px;z-index:2" width="330" height="260" viewBox="0 0 330 260"><g filter="url(#lapiz)"><ellipse cx="165" cy="210" rx="150" ry="34" fill="#1F4E8C" stroke="${T}" stroke-width="4"/><rect x="15" y="100" width="300" height="110" fill="#2B5FA8"/><path d="M15 100 V210 M315 100 V210" stroke="${T}" stroke-width="4"/><ellipse cx="165" cy="100" rx="150" ry="34" fill="#3A74C4" stroke="${T}" stroke-width="4"/>${[-90, -40, 10, 60].map((dx, i) => `<rect x="${165 + dx}" y="${14 + (i % 2) * 12}" width="66" height="88" rx="4" fill="#fff" stroke="${T}" stroke-width="3" transform="rotate(${-12 + i * 8} ${198 + dx} 60)"/>`).join('')}<text x="165" y="182" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="40" fill="#FFE9B0">galletas</text></g></svg>`;
const monstruo = `<svg class="ab" style="left:640px;top:620px;z-index:2" width="300" height="380" viewBox="-10 -10 290 370"><g filter="url(#lapiz)"><path d="M0 0 h220 l40 40 v300 h-260 z" fill="#fff" stroke="${T}" stroke-width="7"/><path d="M220 0 v40 h40" fill="none" stroke="${T}" stroke-width="7"/>${Array.from({ length: 10 }, (_, i) => `<path d="M24 ${150 + i * 17} h${200 - (i % 3) * 30}" stroke="#9a8f84" stroke-width="3"/>`).join('')}<circle cx="80" cy="80" r="26" fill="#fff" stroke="${T}" stroke-width="6"/><circle cx="170" cy="80" r="26" fill="#fff" stroke="${T}" stroke-width="6"/><circle cx="88" cy="86" r="10" fill="${T}"/><circle cx="162" cy="86" r="10" fill="${T}"/><path d="M50 44 l50 18 M200 44 l-50 18" stroke="${T}" stroke-width="8" stroke-linecap="round"/><path d="M70 128 q55 -26 110 0" stroke="${T}" stroke-width="7" fill="none"/></g></svg>`;

// fondo vivo + dibujitos alrededor
const PALETAS = {
  rosa: { bg: '#FF8FB8', acento: '#FFE14D', doo: ['#FFE14D', '#fff', '#6B1E2E'] },
  azul: { bg: '#7FB4FF', acento: '#FFE14D', doo: ['#FFE14D', '#fff', '#FF8FB8'] },
  verde: { bg: '#7CDBA8', acento: '#FF8FB8', doo: ['#fff', '#FFE14D', '#FF5E5E'] },
  amarillo: { bg: '#FFD23F', acento: '#FF8FB8', doo: ['#fff', '#FF5E5E', '#6B1E2E'] },
  lila: { bg: '#C9A2FF', acento: '#FFE14D', doo: ['#FFE14D', '#fff', '#FF8FB8'] },
  coral: { bg: '#FF8A65', acento: '#FFE14D', doo: ['#FFE14D', '#fff', '#6B1E2E'] },
};
const dibujitos = (c) => [['estrella', 940, 300, 1.3], ['corazon', 70, 520, 1.1], ['chispa', 980, 540, 1], ['espiral', 60, 900, 1.1], ['flor', 520, 470, 1], ['chispa', 500, 1000, .9], ['estrella', 990, 1000, .9]].map(([t, x, y, s], i) => doo(t, x, y, s, c[i % c.length], i * 17, ['estrella', 'corazon', 'flor', 'chispa'].includes(t) ? c[i % c.length] : undefined)).join('');

const MEMES = [
  { n: '01-testamento', pal: 'rosa', tags: ['MEME LEGAL', 'FAMILIAR'], setup: `La tía: <span class="is" style="color:${VINO}">“¿Testamento? No hace falta, aquí todos nos llevamos bien.”</span>`,
    dice: 'ajá…<br>eso dicen todas<br>antes del<br>intestado ☕', mon: { cara: 'sorbe', izq: 'cintura', der: 'cafe', fx: ['pregunta'] },
    dato: 'Sin testamento, tu familia tiene que hacer un trámite de <b>intestado</b>. Con testamento, dejas claro lo que quieres.', cta: 'etiqueta a la tía 👀' },
  { n: '02-cobrador', pal: 'azul', tags: ['MEME LEGAL', 'DEUDAS'], setup: `El cobrador a las 11 p.m.: <span class="is" style="color:${VINO}">“Si no paga hoy, va a ir a la cárcel.”</span>`,
    dice: 'mmm…<br>¿y el artículo 17<br>de la Constitución<br>qué? 😎', mon: { cara: 'orgullo', lentes: true, izq: 'cintura', der: 'papel', fx: ['chispas'] },
    dato: '<b>Nadie va a la cárcel por una deuda puramente civil</b> (art. 17 constitucional). La deuda sigue y te pueden demandar, pero amenazar no se vale: queja en el REDECO de la CONDUSEF.', cta: 'mándaselo a quien lo necesite 💛' },
  { n: '03-diciembre', pal: 'verde', tags: ['MEME LEGAL', 'FAMILIAR'], setup: `Mamá y papá en diciembre: <span class="is" style="color:${VINO}">“El 24 contigo y el 31 conmigo.”</span>`,
    dice: '¿y eso…<br>dónde quedó<br>escrito? 🤨', mon: { cara: 'sospecha', izq: 'cruzado', der: 'cruzado' },
    dato: 'Si el convenio no dice nada de las fiestas, <b>pónganlo por escrito</b>. Así nadie se queda esperando en la puerta.', cta: 'guárdalo para el 24 🎄' },
  { n: '04-caja-de-galletas', pal: 'amarillo', tags: ['MEME LEGAL', 'CIVIL'], setup: `Tu abuela guardando cada recibo en <span class="is" style="color:${VINO}">la caja de galletas desde 1987</span>.`,
    dice: 'ella sabía.<br>👏👏👏', mon: { cara: 'orgullo', izq: 'aplaude', der: 'aplaude', fx: ['chispas'] }, extra: lata, monX: 60, diceX: 560, diceY: 600,
    dato: 'Recibos, escrituras, actas y pagos: guárdalos. <b>En un problema legal, lo que puedes probar vale oro.</b>', cta: 'etiqueta a tu abuela 📦' },
  { n: '05-firmita', pal: 'lila', tags: ['MEME LEGAL', 'CIVIL'], setup: `Tú: <span class="is" style="color:${VINO}">“Nomás es una firmita, ¿no?”</span><br>La letra chiquita:`,
    dice: '', mon: { cara: 'shock', izq: 'mejilla', der: 'lupa', fx: ['sudor'] }, extra: monstruo, monX: 90,
    dato: 'Antes de firmar: que no haya espacios en blanco, montos con número y letra, y <b>pide tu copia firmada</b>.', cta: 'guárdalo antes de firmar 📌' },
  { n: '06-pension', pal: 'coral', tags: ['MEME LEGAL', 'FAMILIAR'], setup: `Te dicen: <span class="is" style="color:${VINO}">“Firma aquí y ya no te pido nada de pensión.”</span>`,
    dice: 'alto ✋<br>ese derecho<br>es de tus<br>hijos', mon: { cara: 'enojada', izq: 'cintura', der: 'alto', fx: ['enojo'] },
    dato: 'La pensión es <b>un derecho de tus hijos y no se renuncia</b>. Antes de firmar un convenio, que lo revise una abogada.', cta: 'compártelo con una mamá 🎀' },
];

const pieza = (m) => { const P = PALETAS[m.pal];
  return `<div class="p" style="background:${P.bg}">${dibujitos(P.doo)}
  <div class="ab" style="left:60px;top:60px;z-index:4">${pill(m.tags[0], '#fff', T)}${pill(m.tags[1], VINO, '#fff', VINO)}</div>
  <div class="ab br" style="left:60px;right:60px;top:140px;font-size:66px;color:${T};z-index:4">${m.setup}</div>
  ${m.extra || ''}
  ${MON(m.monX ?? 560, 470, 430, m.mon)}
  ${m.dice ? `<div class="ab g" style="left:${m.diceX ?? 70}px;top:${m.diceY ?? 560}px;width:470px;font-size:62px;line-height:1.08;color:${T};z-index:4;transform:rotate(-3deg)">${m.dice}</div>` : ''}
  <div class="ab" style="left:50px;right:50px;bottom:110px;z-index:5;background:#fff;border:5px solid ${T};border-radius:26px;box-shadow:9px 9px 0 ${T};padding:20px 28px">
    <div class="g" style="font-size:34px;color:${VINO}">✔ lo que sí debes saber:</div>
    <div style="font:500 31px/1.32 Inter;color:${T}">${m.dato}</div></div>
  <div class="ab g" style="right:56px;bottom:${m.dato.length > 140 ? 345 : 305}px;z-index:6;font-size:34px;background:${P.acento};color:${T};border:4px solid ${T};border-radius:40px;padding:6px 22px;transform:rotate(-4deg)">${m.cta}</div>
  ${logo(T, 40)}${grano}</div>`; };

(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const m of MEMES) {
    await p.setContent(`<html><head>${css}</head><body>${defs}${pieza(m)}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${OUT}${m.n}.png` }); console.log(m.n);
  }
  await b.close();
})();
