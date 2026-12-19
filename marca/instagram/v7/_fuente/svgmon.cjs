const fs = require('fs'); const { lic } = require('./monita3.cjs');
const OUT = '/home/user/alegato/public/monita/'; fs.mkdirSync(OUT, { recursive: true });
const filt = `<defs><filter id="lapiz"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="4"/></filter></defs>`;
const P = { saluda: { cara: 'feliz', izq: 'cintura', der: 'saluda' }, lupa: { cara: 'sospecha', izq: 'cintura', der: 'lupa' }, pulgar: { cara: 'tierna', izq: 'cintura', der: 'pulgar' } };
for (const [n, o] of Object.entries(P)) {
  let s = lic(o).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ').replace(/width="100%" height="100%"/, 'width="380" height="440"').replace('viewBox="0 0 300 420"', 'viewBox="-40 -10 380 440"');
  // XML estricto: sin atributos repetidos (se queda el primero, como el navegador) y sin variables CSS.
  const vars = Object.fromEntries([...(s.match(/style="([^"]*)"/)[1].matchAll(/--([a-z]+):([^;]+)/g))].map((m) => [m[1], m[2]]));
  s = s.replace(/var\(--([a-z]+)\)/g, (_, k) => vars[k] || vars.piel);
  s = s.replace(/<([a-zA-Z]+)((?:\s+[a-zA-Z:-]+="[^"]*")*)\s*(\/?)>/g, (m, tag, attrs, sl) => {
    const seen = new Set(); const out = [];
    for (const [, k, v] of attrs.matchAll(/\s+([a-zA-Z:-]+)="([^"]*)"/g)) if (!seen.has(k)) { seen.add(k); out.push(`${k}="${v}"`); }
    return `<${tag}${out.length ? ' ' + out.join(' ') : ''}${sl ? '/' : ''}>`;
  });
  s = s.replace(/(<svg[^>]*>)/, `$1${filt}`);
  fs.writeFileSync(OUT + n + '.svg', s); console.log(n, s.length);
}
