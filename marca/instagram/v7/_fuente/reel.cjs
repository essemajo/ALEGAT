const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const { marca2, P2, P3, doo, logo, css, lic, C, L } = require('./comun12.cjs');
const out = '/home/user/alegato/marca/instagram/v12/';
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence id="turb" type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>`;
const A = (x, y, w, h, spec, inner, base = '', origin = '50% 80%') => `<div class="ab" data-a="${spec}" data-base="${base}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;transform-origin:${origin};visibility:hidden">${inner}</div>`;
const MON = (x, y, w, o, spec, base = '') => A(x, y, w, w * 1.4, spec, `<div style="width:100%;height:100%">${lic(o)}</div>`, base);
const BUB = (x, y, w, txt, spec, size = 54, bg = '#fff') => A(x, y, w, 10, spec, `<div class="g" style="background:${bg};border:5px solid ${C.tinta};border-radius:40px;padding:20px 28px;font-size:${size}px;line-height:1.05;text-align:center;box-shadow:7px 7px 0 ${C.tinta}">${txt}</div>`, '', '20% 100%');
const TXT = (y, size, html, color, spec) => A(60, y, 960, 10, spec, `<div class="let" style="font-size:${size}px;color:${color};text-align:center">${html}</div>`, '', '50% 0%');
const drift = (html) => `<div class="ab" data-drift="1" style="left:0;top:0">${html}</div>`;
const motor = `<script>
const ease = p => 1 - Math.pow(1 - p, 3);
window.setT = (t) => {
  document.getElementById('turb').setAttribute('seed', 1 + Math.floor(t * 8) % 4);
  document.querySelectorAll('[data-bg]').forEach(el => { const [s, e] = el.dataset.bg.split(',').map(Number); el.style.opacity = t >= s && t < e ? 1 : 0; });
  document.querySelectorAll('[data-a]').forEach(el => {
    const [s, e, an] = el.dataset.a.split(','); const S = +s, E = +e; const vis = t >= S && t < E;
    el.style.visibility = vis ? 'visible' : 'hidden'; if (!vis) return; const k = t - S; let tr = ''; el.style.opacity = 1;
    if (an === 'pop') { const p = Math.min(k / 0.3, 1); const sc = p < 0.7 ? p / 0.7 * 1.12 : 1.12 - (p - 0.7) / 0.3 * 0.12; tr = 'scale(' + sc + ')'; }
    if (an === 'shake') tr = 'translateX(' + Math.sin(k * 55) * 9 + 'px) rotate(' + Math.sin(k * 40) * 2 + 'deg)';
    if (an === 'bounce') tr = 'translateY(' + (-Math.abs(Math.sin(k * 6)) * 30) + 'px)';
    if (an === 'sway') tr = 'rotate(' + Math.sin(k * 3) * 4 + 'deg)';
    if (an === 'slideL') tr = 'translateX(' + (1 - ease(Math.min(k / 0.4, 1))) * 800 + 'px)';
    if (an === 'slideD') tr = 'translateY(' + (-(1 - ease(Math.min(k / 0.45, 1))) * 500) + 'px)';
    if (an === 'stamp') { const p = Math.min(k / 0.22, 1); tr = 'scale(' + (2.6 - 1.6 * p) + ')'; el.style.opacity = p; }
    if (an === 'fade') el.style.opacity = Math.min(k / 0.3, 1);
    el.style.transform = (el.dataset.base || '') + ' ' + tr;
  });
  document.querySelectorAll('[data-drift]').forEach((el, i) => el.style.transform = 'translateY(' + Math.sin(t * 2 + i) * 12 + 'px)');
};
</script>`;
const fondoDoo = (c) => drift([['estrella', 80, 300], ['corazon', 930, 380], ['chispa', 120, 1380], ['espiral', 900, 1420], ['flor', 860, 260], ['garabato', 90, 1620], ['chispa', 960, 1640]].map(([t, x, y], i) => doo(t, x, y, 1.2, c[i % c.length], i * 15, ['estrella', 'corazon', 'flor', 'chispa'].includes(t) ? c[i % c.length] : undefined)).join(''));
const REELS = {
'reel1-pov-me-cuentas': { dur: 8.6, html: `<div class="p" style="height:1920px;background:#FFF1E6">${fondoDoo(['#F2B632', '#F59AC8', '#6E8CF0'])}
${TXT(170, 74, `POV: me estás contando<br>${marca2('tu problema', C.vino, '#FFF1E6')}`, C.tinta, '0,9,fade')}
${MON(80, 980, 400, { ...P2, izq: 'abajo', der: 'palma', cara: 'sonrie' }, '0,4.6,sway')}${MON(80, 980, 400, { ...P2, izq: 'mejilla', der: 'mejilla', cara: 'preocupa', fx: ['sudor'] }, '4.6,6.2,shake')}${MON(80, 980, 400, { ...P2, izq: 'abajo', der: 'cafe', cara: 'feliz' }, '6.2,9,sway')}
${BUB(60, 600, 540, 'firmé un papel…', '0.3,1.6,pop')}${BUB(60, 600, 540, '…sin leerlo 😬', '1.6,3.0,pop')}${BUB(60, 600, 540, 'y era un pagaré 🫣', '3.0,4.6,pop')}${BUB(60, 600, 540, '¿ya valí? 😭', '4.6,6.2,pop')}
${MON(560, 960, 420, { izq: 'abajo', der: 'barbilla', cara: 'tierna' }, '0,1.6,sway')}${MON(560, 960, 420, { izq: 'mejilla', der: 'mejilla', cara: 'shock', fx: ['sudor'] }, '1.6,3.0,shake')}${MON(560, 960, 420, { izq: 'abajo', der: 'frente', cara: 'harta' }, '3.0,4.6,sway')}${MON(560, 960, 420, { izq: 'cintura', der: 'cafe', cara: 'sorbe' }, '4.6,6.2,sway')}${MON(560, 960, 420, { izq: 'cintura', der: 'pulgar', cara: 'guino', fx: ['chispas'] }, '6.2,9,bounce')}
${BUB(520, 780, 500, 'respira… ☕', '4.8,6.2,pop', 50, '#DCF8C6')}
${TXT(400, 64, `TRANQUI: CASI TODO TIENE<br>${marca2('UN SIGUIENTE PASO', '#5BA88C', '#FFF1E6')}`, C.tinta, '6.3,9,pop')}
${logo('#b89a8c', 70)}</div>` },
'reel2-carcel-deuda': { dur: 9, html: `<div class="p" style="height:1920px;background:#1F2A5C"><div class="ab" data-bg="3.2,99" style="inset:0;background:#FFF6EA;opacity:0"></div>
${TXT(150, 72, `TE AMENAZAN CON<br>${marca2('CÁRCEL', '#F59AC8', C.tinta)} POR UNA DEUDA…`, '#FFF8EC', '0,3.2,fade')}
${A(140, 470, 800, 10, '0.4,4,slideD', `<div style="background:#fff;border:5px solid ${C.tinta};border-radius:30px;padding:24px 30px;font-family:Inter;font-size:38px;line-height:1.3;box-shadow:8px 8px 0 #F59AC8"><b>⚠️ Cobranza · 2:47 a.m.</b><br>“Si no paga HOY irá a la cárcel.”</div>`)}
${MON(330, 1000, 420, { ...P3, izq: 'mejilla', der: 'cel', cara: 'preocupa', fx: ['sudor'] }, '0,3.2,shake')}
${A(260, 500, 560, 220, '3.2,4.4,stamp', `<div style="border:12px solid ${C.rojo};color:${C.rojo};border-radius:28px;font-family:'Patrick Hand SC';font-size:170px;text-align:center;line-height:190px;background:rgba(255,246,234,.85)">FALSO</div>`, 'rotate(-8deg)', '50% 50%')}
${TXT(150, 64, `NADIE PUEDE METERTE A LA CÁRCEL<br>${marca2('POR UNA DEUDA CIVIL', C.vino, '#FFF6EA')}`, C.tinta, '4.0,9,pop')}
${BUB(100, 470, 880, '📜 Constitución, artículo 17', '4.4,9,pop', 50, '#FFF8EC')}
${BUB(100, 640, 880, '⚖️ la deuda sigue: te pueden demandar ante un juez', '5.2,9,pop', 44, '#FFE3CF')}
${BUB(100, 830, 880, '📢 si te amenazan: queja en el REDECO de la CONDUSEF', '6.0,9,pop', 44, '#DCEBD2')}
${MON(140, 1080, 380, { ...P3, izq: 'abajo', der: 'cel', cara: 'sonrie' }, '3.2,9,sway')}${MON(500, 1070, 390, { izq: 'cintura', der: 'alto', cara: 'ceja' }, '3.2,6.8,slideL')}${MON(450, 1070, 390, { izq: 'abajo', der: 'hombro', cara: 'tierna', fx: ['corazones'] }, '6.8,9,sway', 'scaleX(-1)')}
${TXT(985, 48, `💛 mándaselo a quien lo necesite`, C.vino, '7.0,9,pop')}
${logo('#b89a8c', 60)}</div>` },
'reel3-mil-caras': { dur: 7.2, html: (() => { const P = [['cuando leo la letra chiquita', { izq: 'cintura', der: 'lupa', cara: 'sospecha' }], ['cuando dicen “es nomás un trámite”', { izq: 'cruzado', der: 'cruzado', cara: 'ceja' }], ['cuando firmaron sin leer', { izq: 'mejilla', der: 'mejilla', cara: 'grito', fx: ['sudor'] }], ['cuando hay chisme legal', { izq: 'boca', der: 'palomitas', cara: 'tierna' }], ['cuando me piden firmar en blanco', { izq: 'cintura', der: 'alto', cara: 'enojada', fx: ['enojo'] }], ['cuando guardaron TODAS las capturas', { izq: 'corazon', der: 'corazon', cara: 'enamora', fx: ['corazones'] }], ['cuando todo quedó por escrito', { izq: 'arriba', der: 'arriba', cara: 'feliz', salto: true, fx: ['chispas'] }]];
  const bgs = ['#F59AC8', '#F2B632', '#6E8CF0', '#9ED3B7', '#E86F51', '#FFE3CF', '#DCEBD2'];
  return `<div class="p" style="height:1920px;background:#fff">${P.map((_, i) => `<div class="ab" data-bg="${0.6 + i * 0.9},${1.5 + i * 0.9}" style="inset:0;background:${bgs[i]};opacity:0"></div>`).join('')}<div class="ab" data-bg="0,0.6" style="inset:0;background:${C.vino}"></div>
  ${TXT(700, 110, `LAS CARAS DE<br>TU ABOGADA…`, '#FFF4D6', '0,0.6,pop')}
  ${P.map(([t, o], i) => `${TXT(260, 70, t.toUpperCase(), C.tinta, `${0.6 + i * 0.9},${1.5 + i * 0.9},pop`)}${MON(270, 640, 540, o, `${0.6 + i * 0.9},${1.5 + i * 0.9},${i === 2 ? 'shake' : i === 6 ? 'bounce' : 'pop'}`)}`).join('')}
  ${logo('#8f867a', 70)}</div>`; })() },
};
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  const FPS = 30;
  for (const [n, { dur, html }] of Object.entries(REELS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    const dir = `frames_${n}`; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir);
    await p.setContent(`<html><head>${css}</head><body>${defs}${html}${motor}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
    const N = Math.round(dur * FPS);
    for (let f = 0; f < N; f++) { await p.evaluate(t => window.setT(t), f / FPS); await p.screenshot({ path: `${dir}/f${String(f).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 90, clip: { x: 0, y: 0, width: 1080, height: 1920 } }); }
    execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${dir}/f%04d.jpg -c:v libx264 -preset medium -crf 20 -pix_fmt yuv420p -movflags +faststart ${out}${n}.mp4`);
    execSync(`ffmpeg -y -loglevel error -ss ${(dur * 0.7).toFixed(2)} -i ${out}${n}.mp4 -frames:v 1 ${n}-thumb.png`);
    console.log(n, N, 'frames');
  }
  await b.close();
})();
