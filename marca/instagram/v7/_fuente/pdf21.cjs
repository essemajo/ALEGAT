const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v21/'; fs.mkdirSync('pdf21', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf21/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf21/${n}.jpg`).toString('base64'); };
const ns = ['F1-hola-somos-ampara','F2-somos-nosotros','F3-en-que-te-ayudamos','01-primera-navidad','02-papa-convivencias','03-detuvieron-a-mi-hijo','04-lo-que-dices','05-ex-11pm','06-senales'].flatMap(n => [n + '-1', n + '-2-oferta']);
const feed = 'data:image/jpeg;base64,' + fs.readFileSync('/home/user/alegato/marca/instagram/plan-feed/feed-propuesto-numerado.jpg').toString('base64');
const html = `<!DOCTYPE html><html><body style="margin:0"><div style="width:1080px;height:1350px;page-break-after:always;display:flex;justify-content:center;background:#fff"><img src="${feed}" style="height:1350px"></div>${ns.map(n => `<div style="width:1080px;height:1350px;page-break-after:always"><img src="${img(n)}" style="width:1080px;height:1350px;display:block"></div>`).join('')}</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.waitForTimeout(400);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/Ampara-tanda-21-y-plan-de-feed.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
