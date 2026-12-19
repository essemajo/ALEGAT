const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v20/'; fs.mkdirSync('pdf20/ofertas-para-memes-anteriores', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf20/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf20/${n}.jpg`).toString('base64'); };
const ns = ['01-cuando-por-fin-cuentas','02-mama-6am','03-abuela-testamento','04-se-esta-amiga','05-consejos-de-la-tia','06-afuera-del-juzgado'].flatMap(n=>[n+'-1',n+'-2-oferta']).concat(['rosa','azul','verde','amarillo','lila','coral'].map(c=>'ofertas-para-memes-anteriores/oferta-'+c));
const html = `<!DOCTYPE html><html><body style="margin:0">${ns.map(n => `<div style="width:1080px;height:1350px;page-break-after:always"><img src="${img(n)}" style="width:1080px;height:1350px;display:block"></div>`).join('')}</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.waitForTimeout(300);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/v20/Ampara-carruseles-199.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
