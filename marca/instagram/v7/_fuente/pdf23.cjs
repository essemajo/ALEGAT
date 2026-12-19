const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v23/'; fs.mkdirSync('pdf23', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf23/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf23/${n}.jpg`).toString('base64'); };
const ns = ['01-no-tiene-trabajo-pero','02-citatorio-quieres-vs-debes','03-le-preste-a-mi-compa','04-ese-nino-no-es-mio','05-starter-pack-estafas','06-terreno-confia-en-mi'].flatMap(n => [n + '-1', n + '-2-oferta']);
const html = `<!DOCTYPE html><html><body style="margin:0">${ns.map(n => `<div style="width:1080px;height:1350px;page-break-after:always"><img src="${img(n)}" style="width:1080px;height:1350px;display:block"></div>`).join('')}</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.waitForTimeout(400);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/Ampara-memes-penal-civil-familiar.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
