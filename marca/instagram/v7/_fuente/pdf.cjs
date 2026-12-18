const { chromium } = require('playwright'); const fs = require('fs');
const { lic, C } = require('./monita2.cjs');
const base = '/home/user/alegato/marca/instagram/';
const S0 = [
  ['v11', '4 carruseles virales', '(que informan y acompañan)', 'Tanda nueva · 4 publicaciones', { izq: 'cintura', der: 'pluma', cara: 'orgullo', lentes: true, fx: ['chispas'] }, '#F2B632'],
  ['v10', 'Más equilibrio', '(corazón, humor y datos)', 'Tanda nueva · 12 piezas', { izq: 'cintura', der: 'pulgar', cara: 'guino', fx: ['chispas'] }, '#F59AC8'],
  ['v9', 'El equilibrio', '(ilustración con corazón)', 'Tanda nueva · 9 piezas', { ...{ izq: 'cintura', der: 'saluda', cara: 'feliz', fx: ['corazones'] } }, '#165C47'],
  ['v8', 'Guía de supervivencia legal', '(con memes)', 'Paquete nuevo · 17 piezas', { izq: 'carpeta', der: 'megafono', cara: 'risa', fx: ['chispas'] }, C.vino],
  ['v7', 'La monita con mil caras', '(memes virales)', '13 piezas', { izq: 'boca', der: 'palomitas', cara: 'tierna' }, C.mostaza],
  ['v6', 'Problemas típicos', '(que nadie te explica)', '9 piezas', { izq: 'cintura', der: 'lupa', cara: 'guino' }, C.rosa],
  ['v5', 'Las reacciones de la monita', '', '7 piezas', { izq: 'mejilla', der: 'mejilla', cara: 'shock' }, C.anil],
  ['v4', 'Primera serie dibujada', '', '6 piezas', { izq: 'cintura', der: 'pluma', cara: 'sonrie' }, '#DCE7D2'],
];
const solo = process.argv[2] ? process.argv[2].split(',') : null;
const S = solo ? S0.filter(x => solo.includes(x[0])) : S0;
const OUT = process.argv[3] || '/home/user/alegato/marca/instagram/Ampara-monita-todas-las-series.pdf';
const SUB = process.argv[4] || 'todas las series en un solo lugar';
const md = (t) => t.split('\n').map(l => {
  if (/^\|/.test(l)) { if (/^\|[\s:|-]+\|?\s*$/.test(l)) return ''; const c = l.replace(/^\||\|\s*$/g, '').split('|').map(x => x.trim().replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '$1')); return `<div class="fila">${c.map((x, i) => `<span class="c${i}">${x}</span>`).join('')}</div>`; }
  l = l.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '$1');
  if (/^# /.test(l)) return `<h2>${l.slice(2)}</h2>`; if (/^## /.test(l)) return `<h3>${l.slice(3)}</h3>`; if (/^### /.test(l)) return `<h4>${l.slice(4)}</h4>`;
  if (/^&gt; /.test(l)) return `<p class="nota">${l.slice(5)}</p>`; if (/^---/.test(l)) return '<hr>'; if (/^[-*] /.test(l)) return `<p class="li">• ${l.slice(2)}</p>`;
  return l.trim() ? `<p>${l}</p>` : '';
}).join('');
const claro = (bg) => [C.vino, C.anil, '#165C47'].includes(bg);
let html = `<html><head><link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Bricolage+Grotesque:opsz,wght@12..96,800&family=Gaegu:wght@700&family=Instrument+Serif:ital@1&family=Inter:wght@400;500;700&display=block" rel="stylesheet"><style>
@page{size:1080px 1350px;margin:0}*{box-sizing:border-box}body{margin:0;font-family:Inter;color:${C.tinta}}
.pg{width:1080px;height:1350px;position:relative;overflow:hidden;page-break-after:always}
.pg img{width:1080px;height:1350px;display:block}
.h{font-family:'Bricolage Grotesque';font-weight:800;letter-spacing:-.03em;line-height:.98}
.s{font-family:'Instrument Serif';font-style:italic}.g{font-family:Gaegu;font-weight:700}
.txt{padding:90px 100px;font-size:27px;line-height:1.5;background:${C.crema}}
.txt h2{font-family:'Bricolage Grotesque';font-size:52px;line-height:1.05;margin:0 0 24px;color:${C.vino}}.txt h3{font-size:34px;margin:30px 0 8px}
.txt p{margin:0 0 16px}.txt .nota{background:#fff;border-left:6px solid ${C.mostaza};padding:14px 20px}.txt .fila{display:flex;gap:18px;border-bottom:2px solid #e2d9cc;padding:10px 0;font-size:25px}.txt .fila span{flex:1}.txt .fila .c0{flex:0 0 220px;font-weight:700}.txt .fila .c1{flex:0 0 200px;color:#6B1E2E}.txt hr{border:0;border-top:3px dashed #cfc6b8;margin:26px 0}
</style></head><body><svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>`;
const logoTxt = (c) => `<div style="position:absolute;left:0;right:0;bottom:60px;text-align:center;font-family:Cinzel;font-weight:600;letter-spacing:.2em;font-size:34px;color:${c}">AMPARA</div>`;
html += `<div class="pg" style="background:${C.vino};color:${C.crema}">
<div class="g" style="position:absolute;left:90px;top:100px;font-size:50px;color:${C.mostaza}">contenido para Instagram ✦</div>
<div class="h" style="position:absolute;left:90px;top:180px;width:900px;font-size:130px">Ampara × la monita</div>
<div class="s" style="position:absolute;left:90px;top:480px;font-size:70px;color:${C.mostaza}">${SUB}</div>
<div style="position:absolute;left:90px;top:640px;font-size:34px;line-height:1.7">${S.map(([v, t], i) => `${i + 1}. ${t}`).join('<br>')}</div>
<div style="position:absolute;right:70px;bottom:150px;width:330px;height:462px">${lic({ izq: 'saluda', der: 'carpeta', cara: 'feliz', fx: ['chispas'] })}</div>
<div style="position:absolute;left:90px;bottom:170px;width:560px;font-size:24px;opacity:.85">Antes de publicar, la Lic. Martha debe aprobar cada pieza. Los textos para cada imagen vienen al final de cada sección.</div>
${logoTxt('#e6c9c4')}</div>`;
S.forEach(([v, t, sub, n, pose, bg], i) => {
  const tc = claro(bg) ? C.crema : C.tinta;
  html += `<div class="pg" style="background:${bg};color:${tc}"><div class="g" style="position:absolute;left:90px;top:110px;font-size:48px">sección ${i + 1} · ${n}</div>
<div style="position:absolute;left:90px;top:190px;width:900px"><div class="h" style="font-size:108px">${t}</div>${sub ? `<div class="s" style="font-size:66px;margin-top:18px">${sub}</div>` : ''}</div>
<div style="position:absolute;left:330px;top:660px;width:400px;height:560px">${lic(pose)}</div>${logoTxt(tc)}</div>`;
  fs.readdirSync(base + v).filter(f => f.endsWith('.png')).sort().forEach(f => { html += `<div class="pg"><img src="file:///tmp/claude-0/s/950612268981/scratchpad/pdfimg/${v}-${f.slice(0, -4)}.jpg"></div>`; });
  html += `<div class="txt" style="page-break-after:always">${md(fs.readFileSync(base + v + '/textos.md', 'utf8'))}</div>`;
});
html += '</body></html>';
fs.writeFileSync('todo.html', html);
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file:///tmp/claude-0/s/950612268981/scratchpad/todo.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(800);
  await p.pdf({ path: OUT, width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
