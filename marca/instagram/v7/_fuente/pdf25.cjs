const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v25/'; fs.mkdirSync('pdf25', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf25/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf25/${n}.jpg`).toString('base64'); };
const ns = ['01-aguinaldo-y-pension','02-posada-y-volante','03-navidad-aqui-ano-nuevo-alla','04-regalos-garantia','05-estafas-navidenas','06-preguntas-de-la-cena','07-balazos-al-aire','08-12-uvas-12-propositos'].flatMap(n => [n + '-1', n + '-2-oferta']);
const html = `<!DOCTYPE html><html><body style="margin:0">${ns.map(n => `<div style="width:1080px;height:1350px;page-break-after:always"><img src="${img(n)}" style="width:1080px;height:1350px;display:block"></div>`).join('')}</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.waitForTimeout(400);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/Ampara-navidad-y-ano-nuevo.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
