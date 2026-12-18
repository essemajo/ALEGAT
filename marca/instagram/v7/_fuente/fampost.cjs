const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs'); const { P } = require('./familia.cjs');
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter><filter id="grano"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .15  0 0 0 0 .1  0 0 0 .14 0"/></filter></svg>`;
const fila = (ks) => `<div style="display:flex;justify-content:center;align-items:flex-end;gap:6px">${ks.map(k => { const { nombre, o, peq } = k === 'monita' ? { nombre: 'la monita', o: { izq: 'cintura', der: 'saluda', cara: 'feliz' } } : P[k]; return `<div style="width:${peq ? 190 : 245}px;text-align:center"><div style="height:${peq ? 266 : 343}px">${lic(o)}</div><div style="font:700 40px Caveat;color:#3A2A20;margin-top:-6px">${nombre}</div></div>`; }).join('')}</div>`;
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.setContent(`<html><head><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Amatic+SC:wght@700&family=Cinzel:wght@600&display=block" rel="stylesheet"></head><body style="margin:0">${defs}
  <div style="width:1080px;height:1350px;position:relative;background:radial-gradient(circle at 50% 30%,#FBF1E4,#F0DCC4);overflow:hidden">
  <div style="position:absolute;top:70px;width:100%;text-align:center;font:700 64px 'Amatic SC';letter-spacing:.08em;color:#6B1E2E">LA FAMILIA DE LA MONITA</div>
  <div style="position:absolute;top:150px;width:100%;text-align:center;font:700 54px Caveat;color:#3A2A20">porque nadie debería pasar esto a solas 🤍</div>
  <div style="position:absolute;top:250px;width:100%">${fila(['vale', 'monita', 'mama', 'ana'])}</div>
  <div style="position:absolute;top:740px;width:100%">${fila(['abuela', 'nina', 'bebe', 'tia'])}</div>
  <div style="position:absolute;bottom:60px;width:100%;text-align:center;font:600 24px Cinzel;letter-spacing:.22em;color:#6B1E2E">AMPARA</div>
  <svg style="position:absolute;inset:0" width="1080" height="1350"><rect width="100%" height="100%" filter="url(#grano)"/></svg></div></body></html>`);
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: '/home/user/alegato/marca/instagram/v13/personajes-familia.png' }); await b.close();
})();
