const { chromium } = require('playwright');
const { lic } = require('./monita3.cjs');
const defs = `<svg width="0" height="0" style="position:absolute"><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></svg>`;
const P = {
  vale:   { nombre: 'Vale', o: { peinado: 'largo', pelo: '#3B2A20', mechas: '#A07E60', piel: '#E8B89C', aretes: '#D4A23A', ropa: 'blusa', saco: '#E8A598', rubor: .8, cara: 'sonrie', der: 'cel' } },
  bebe:   { nombre: 'Mia (bebé)', o: { peinado: 'coletas', pelo: '#2A1A14', piel: '#E9B898', ropa: 'tejido', saco: '#F3EBDD', rubor: .95, cara: 'feliz', izq: 'palma', der: 'palma' }, peq: true },
  abuela: { nombre: 'Doña Chayo', o: { peinado: 'corto', pelo: '#5E5650', piel: '#B98966', ropa: 'blusa', saco: '#8FA37A', arrugas: true, cara: 'sonrie', izq: 'abajo', der: 'mano' } },
  nina:   { nombre: 'Sofi', o: { peinado: 'cola', pelo: '#2A1A14', piel: '#E3B08E', ropa: 'vaquera', saco: '#EFE6D6', labial: '#C8283A', cara: 'tierna', izq: 'abajo', der: 'saluda' }, peq: true },
  mama:   { nombre: 'Dani', o: { peinado: 'largo', pelo: '#8E1F2E', mechas: '#C2384A', piel: '#D9A07E', lentes: 'claros', ropa: 'tirantes', saco: '#EBA3B8', labial: '#C8283A', cara: 'sonrie', izq: 'cintura', der: 'pulgar' } },
  tia:    { nombre: 'Tía Lupe', o: { peinado: 'corto', pelo: '#1E1A18', piel: '#C48E68', ropa: 'bicolor', saco: '#EBA3B8', saco2: '#1E1A18', arrugas: true, cara: 'feliz', izq: 'abajo', der: 'palma' } },
  ana:    { nombre: 'Ale', o: { peinado: 'largo', pelo: '#241712', mechas: '#4A3226', piel: '#DCA683', aretes: '#F4F1EA', collar: '#F4F1EA', ropa: 'encaje', saco: '#1E1A18', cara: 'sonrie', izq: 'cintura', der: 'abajo' } },
};
if (require.main === module) (async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1750, height: 700 } });
  const html = Object.values(P).map(({ nombre, o, peq }) => `<div style="width:250px;text-align:center;font:600 24px sans-serif"><div style="height:${peq ? 300 : 380}px;width:${peq ? 200 : 250}px;margin:${peq ? 80 : 0}px auto 0">${lic(o)}</div>${nombre}</div>`).join('');
  await p.setContent(`<body style="margin:0;background:#F6EEE3">${defs}<div style="display:flex;align-items:flex-end;padding:40px 0">${html}</div></body>`);
  await p.waitForTimeout(300); await p.screenshot({ path: 'familia.png' }); await b.close();
})();
module.exports = { P };
