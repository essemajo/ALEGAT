const { chromium } = require('playwright'); const fs = require('fs'); const { execSync } = require('child_process');
const d = '/home/user/alegato/marca/instagram/v14/'; fs.mkdirSync('pdf14', { recursive: true });
const img = n => { execSync(`python3 -c "from PIL import Image; Image.open('${d}${n}.png').convert('RGB').save('pdf14/${n}.jpg', quality=82)"`); return 'data:image/jpeg;base64,' + fs.readFileSync(`pdf14/${n}.jpg`).toString('base64'); };
const pag = (inner, bg = '#FBF4EA') => `<div style="width:1080px;height:1350px;page-break-after:always;background:${bg};position:relative;overflow:hidden">${inner}</div>`;
const full = n => pag(`<img src="${img(n)}" style="width:1080px;height:1350px;display:block">`);
const comp = (t, ns) => pag(`<div style="font:700 64px Caveat;color:#6B1E2E;text-align:center;margin-top:50px">${t}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:18px 30px;padding:10px 130px">${ns.map((n, i) => `<div style="text-align:center"><img src="${img(n)}" style="width:100%;border-radius:12px;box-shadow:0 6px 18px #0002"><div style="font:700 34px Caveat;color:#2A2420">${['A · Meme clásico', 'B · Cielo grande', 'C · Crayón', 'D · Combinado ⭐'][i]}</div></div>`).join('')}</div>`);
const html = `<!DOCTYPE html><html><head><link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Patrick+Hand+SC&family=Cinzel:wght@600&display=block" rel="stylesheet"><style>body{margin:0}td,th{font-size:30px;text-align:left;padding:14px 12px;border-bottom:2px dashed #d8c6b0;vertical-align:top}</style></head><body>
${pag(`<div style="padding:110px 90px;font-family:'Patrick Hand SC';color:#2A2420"><div style="font:600 26px Cinzel;letter-spacing:.2em;color:#6B1E2E">AMPARA</div><div style="font:700 110px/1 Caveat;color:#6B1E2E;margin:30px 0">Laboratorio<br>de estilos</div><div style="font-size:40px;line-height:1.3">El mismo meme dibujado en 4 estilos, para elegir cuál nos da más impacto.<br><br>Después: 4 memes nuevos en el estilo combinado (D), con la familia de la monita.</div></div>`)}
${comp('Meme 1 · «aquí todos nos llevamos bien»', ['A-testamento', 'B-testamento', 'C-testamento', 'D-testamento'])}
${comp('Meme 2 · el cobrador a las 11 p. m.', ['A-cobrador', 'B-cobrador', 'C-cobrador', 'D-cobrador'])}
${pag(`<div style="padding:80px 70px;font-family:'Patrick Hand SC';color:#2A2420;font-size:30px;line-height:1.3"><div style="font:700 72px Caveat;color:#6B1E2E">Mi análisis</div><table style="border-collapse:collapse;margin-top:20px">
<tr><th>Estilo</th><th>Ventaja</th><th>Riesgo</th></tr>
<tr><td><b>A · Meme clásico</b></td><td>Se entiende en 1 segundo; se manda mucho por DM</td><td>Se parece a miles de cuentas; poca emoción</td></tr>
<tr><td><b>B · Cielo grande</b></td><td>El más bonito y emocional; ideal para Reels y frases</td><td>Caras chiquitas; el chiste pierde fuerza</td></tr>
<tr><td><b>C · Crayón</b></td><td>Se siente hecho a mano; da confianza y se guarda</td><td>Se lee un poco más lento</td></tr>
<tr><td><b>D · Combinado ⭐</b></td><td>Gancho de meme + calidez pintada + personajes grandes + dato útil + invitación a compartir</td><td>Cuidar que el texto no se amontone</td></tr></table>
<div style="margin-top:40px;font:700 46px/1.15 Caveat;color:#6B1E2E">Recomendación: D para las publicaciones, B para Reels y frases, A solo para tendencias rápidas.</div>
<div style="margin-top:20px;font-size:26px;color:#6E6762">Es una predicción con base en lo que más pesa hoy en Instagram (guardados, compartidos y envíos por DM). Se confirma midiendo las primeras 2-3 semanas.</div></div>`)}
${['D-diciembre', 'D-caja-de-galletas', 'D-firmita', 'D-pension'].map(full).join('')}
</body></html>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.setContent(html); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.pdf({ path: '/home/user/alegato/marca/instagram/Ampara-laboratorio-de-estilos.pdf', width: '1080px', height: '1350px', printBackground: true }); await b.close(); })();
