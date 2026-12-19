// v17 — Memes de la monita: humor, ternura, movimiento y un dato útil. Formatos de meme variados.
const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs');
const { doo, logo } = require('./comun12.cjs');

const W = 1080, H = 1350, T = '#2A2420', VINO = '#6B1E2E', AM = '#FFE14D', ROSA = '#FF8FB8';
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .1 0"/></filter></svg>`;
const css = `<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:wght@700;800&family=Instrument+Serif:ital@1&family=Gaegu:wght@700&family=Inter:wght@500;700&display=block" rel="stylesheet"><style>
*{box-sizing:border-box}body{margin:0}.p{width:${W}px;height:${H}px;position:relative;overflow:hidden}.ab{position:absolute}
.br{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.015em;line-height:1.05}.is{font-family:'Instrument Serif',serif;font-style:italic;font-weight:400;letter-spacing:0}.g{font-family:Gaegu;font-weight:700;line-height:1.05}
</style>`;
const grano = `<svg class="ab" style="inset:0;z-index:20;pointer-events:none;mix-blend-mode:multiply" width="${W}" height="${H}"><rect width="100%" height="100%" filter="url(#grano)"/></svg>`;
const MON = (x, y, w, o, rot = 0, z = 3) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:${z};transform:rotate(${rot}deg)">${lic(o)}</div>`;
const pill = (t, bg, c, borde = T) => `<span style="display:inline-block;font:700 24px Inter;letter-spacing:.06em;padding:8px 18px;border-radius:30px;background:${bg};color:${c};border:3px solid ${borde};margin-right:10px">${t}</span>`;
const tags = (a, b) => `<div class="ab" style="left:56px;top:54px;z-index:6">${pill(a, '#fff', T)}${pill(b, VINO, '#fff', VINO)}</div>`;
const D = (t, x, y, s, c, r = 0) => doo(t, x, y, s, c, r, ['estrella', 'corazon', 'flor', 'chispa'].includes(t) ? c : undefined);
// estallido de cómic
const boom = (x, y, r, c, txt = '', fs = 40, rot = -8) => { const pts = Array.from({ length: 24 }, (_, i) => { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r * .72 : r; return `${r + Math.cos(a) * rr},${r + Math.sin(a) * rr}`; }).join(' ');
  return `<div class="ab" style="left:${x - r}px;top:${y - r}px;width:${r * 2}px;height:${r * 2}px;z-index:7;transform:rotate(${rot}deg)"><svg width="${r * 2}" height="${r * 2}" style="position:absolute;inset:0;overflow:visible"><g filter="url(#lapiz)"><polygon points="${pts}" fill="${c}" stroke="${T}" stroke-width="5"/></g></svg><div class="br" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:${fs}px;color:${T};padding:${r * .3}px">${txt}</div></div>`; };
// líneas de movimiento
const vel = (x, y, s = 1, rot = 0) => `<svg class="ab" style="left:${x}px;top:${y}px;z-index:2;transform:rotate(${rot}deg)" width="${120 * s}" height="${90 * s}" viewBox="0 0 120 90"><g filter="url(#lapiz)" stroke="${T}" stroke-width="5" stroke-linecap="round"><path d="M10 15 h70 M30 45 h85 M10 75 h60"/></g></svg>`;
const confeti = (x0, y0, w, h, n = 40) => Array.from({ length: n }, (_, i) => { const x = x0 + (i * 137) % w, y = y0 + (i * 89) % h, c = [AM, ROSA, '#7FB4FF', '#7CDBA8', '#FF8A65'][i % 5]; return `<div class="ab" style="left:${x}px;top:${y}px;width:${14 + i % 3 * 4}px;height:${8 + i % 2 * 6}px;background:${c};border:2px solid ${T};border-radius:3px;transform:rotate(${i * 37}deg);z-index:2"></div>`; }).join('');
const gotas = (x0, y0, w, h, n = 30) => Array.from({ length: n }, (_, i) => `<div class="ab" style="left:${x0 + (i * 131) % w}px;top:${y0 + (i * 71) % h}px;width:5px;height:26px;background:#5B7BB5;border-radius:4px;transform:rotate(12deg);opacity:.75;z-index:2"></div>`).join('');
const dato = (txt, bottom = 104, titulo = '✔ lo que sí debes saber:') => `<div class="ab" style="left:50px;right:50px;bottom:${bottom}px;z-index:9;background:#fff;border:5px solid ${T};border-radius:26px;box-shadow:9px 9px 0 ${T};padding:18px 26px"><div class="g" style="font-size:32px;color:${VINO}">${titulo}</div><div style="font:500 29px/1.3 Inter;color:${T}">${txt}</div></div>`;
const cta = (t, bottom, bg = AM, right = 56, extra = '') => `<div class="ab g" style="right:${right}px;bottom:${bottom}px;${extra}z-index:10;font-size:33px;background:${bg};color:${T};border:4px solid ${T};border-radius:40px;padding:6px 22px;transform:rotate(-4deg)">${t}</div>`;
const titulo = (html, top = 130, fs = 64, c = T) => `<div class="ab br" style="left:56px;right:56px;top:${top}px;font-size:${fs}px;color:${c};z-index:6">${html}</div>`;
const fin = (c = T) => `${logo(c, 40)}${grano}`;


module.exports = { W, H, T, VINO, AM, ROSA, defs, css, grano, MON, pill, tags, D, boom, vel, confeti, gotas, dato, cta, titulo, fin, lic, doo, logo };
