const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v18/'; fs.mkdirSync('pdf18', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf18/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf18/${n}.jpg`).toString('base64'); };
const ns = ['01-tipos-demanda', '02-flags-renta', '03-bingo-pension', '04-mito-custodia', '05-despues-lo-arreglamos', '06-postal-ciclo'];
const html = `<!DOCTYPE html><html><body style="margin:0">${ns.map(n => `<div style="width:1080px;height:1350px;page-break-after:always"><img src="${img(n)}" style="width:1080px;height:1350px;display:block"></div>`).join('')}</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.waitForTimeout(300);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/Ampara-memes-monita-humor-2.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
