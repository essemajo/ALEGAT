// v19 — Memes de la monita con técnicas de PNL y psicología (uso ético) + dato legal + humor/ternura
const { chromium } = require('playwright');
const { W, H, T, VINO, AM, ROSA, defs, css, MON, tags, D, boom, confeti, dato, cta, titulo, fin, lic } = require('./comun17.cjs');
const OUT = '/home/user/alegato/marca/instagram/v19/';
const AZUL = '#7FB4FF', VERDE = '#7CDBA8', LILA = '#C9A2FF', CORAL = '#FF8A65', AMAR = '#FFD23F';
const caja = (x, y, w, h, bg, inner, r = 0, z = 2) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;background:${bg};border:5px solid ${T};border-radius:24px;box-shadow:7px 7px 0 ${T};overflow:hidden;transform:rotate(${r}deg);z-index:${z}">${inner}</div>`;
const mini = (x, y, w, o, r = 0) => `<div class="ab" style="left:${x}px;top:${y}px;width:${w}px;height:${w * 1.4}px;z-index:3;transform:rotate(${r}deg)">${lic(o)}</div>`;
const tache = (t) => `<span style="text-decoration:line-through;text-decoration-color:#FF3B3B;text-decoration-thickness:6px;opacity:.8">${t}</span>`;

const PIEZAS = {
// 1 ─ Interrupción de patrón: "deja de hacer scroll"
'01-deja-el-scroll': () => `<div class="p" style="background:${CORAL}">${tags('ALTO', 'CIVIL')}
  <div class="ab br" style="left:56px;right:56px;top:120px;font-size:92px;line-height:.98;color:#fff;z-index:6;text-shadow:5px 5px 0 ${T}">DEJA DE<br>HACER SCROLL…</div>
  <div class="ab br" style="left:56px;right:420px;top:340px;font-size:50px;color:${T};z-index:6">si alguna vez firmaste algo <span class="is" style="color:#fff">sin leerlo</span> 👀</div>
  ${MON(640, 300, 400, { cara: 'ceja', izq: 'cintura', der: 'alto' })}
  ${boom(830, 320, 80, AM, '¡ey!', 40, 10)}
  ${caja(56, 640, 600, 370, '#fff', `<div class="ab g" style="left:24px;top:16px;font-size:40px;color:${VINO}">si ya pasó, respira y haz esto:</div>
    <div class="ab g" style="left:24px;top:80px;right:20px;font-size:40px;line-height:1.3;color:${T}">1️⃣ busca tu copia<br>2️⃣ revisa fechas y montos<br>3️⃣ subraya lo que no entiendas<br>4️⃣ pregúntale a una abogada</div>`, -1.5)}
  <div class="ab g" style="left:700px;top:880px;width:340px;font-size:44px;color:${T};z-index:5;transform:rotate(5deg)">nadie nace<br>sabiendo,<br>amiga 🫶</div>
  ${dato('Firmar sin leer pasa más de lo que crees. <b>Muchas situaciones todavía tienen solución</b> si actúas a tiempo y con tu copia en la mano.', 104)}
  ${fin()}</div>`,

// 2 ─ Reencuadre: cambia la frase, cambia cómo te sientes
'02-reencuadre': () => { const par = (y, mal, bien, bg) => caja(56, y, 968, 200, bg, `<div class="ab g" style="left:26px;top:18px;font-size:42px;color:${T}">${tache(mal)}</div><div class="ab g" style="left:26px;top:96px;font-size:48px;color:${T}">✔ ${bien}</div>`);
  return `<div class="p" style="background:${AZUL}">${tags('CAMBIA EL CHIP', 'FAMILIAR')}
  <div class="ab br" style="left:56px;right:300px;top:120px;font-size:62px;color:${T};z-index:6">Frases que la monita <span class="is" style="color:#fff">te pide cambiar hoy:</span></div>
  ${par(300, '“pedir pensión es ser interesada”', 'pedir pensión es <b>cuidar a mis hijos</b>', '#fff')}
  ${par(530, '“ir con una abogada es exagerar”', 'ir con una abogada es <b>informarme</b>', AM)}
  ${par(760, '“divorciarme es fracasar”', 'divorciarme es <b>elegir mi paz</b>', '#FFE3EE')}
  ${mini(820, 50, 180, { cara: 'guino', izq: 'cintura', der: 'pluma', fx: ['chispas'] }, 6)}
  ${dato('La pensión alimenticia es <b>un derecho de tus hijos</b>, no un favor ni un capricho. Pedirla es cumplir con ellos.', 104)}
  ${cta('¿cuál frase te tocó? 💬', 330, ROSA, 60)}${fin()}</div>`; },

// 3 ─ Elige una puerta (participación)
'03-elige-puerta': () => { const puerta = (x, letra, txt, bg, o) => `<div class="ab" style="left:${x}px;top:330px;width:300px;height:560px;z-index:2">
    <div style="position:absolute;inset:0;background:${bg};border:6px solid ${T};border-radius:150px 150px 16px 16px;box-shadow:7px 7px 0 ${T}"></div>
    <div class="br" style="position:absolute;left:0;right:0;top:30px;text-align:center;font-size:90px;color:${T}">${letra}</div>
    <div class="g" style="position:absolute;left:20px;right:20px;top:150px;text-align:center;font-size:38px;color:${T}">${txt}</div>
    <div style="position:absolute;right:30px;top:300px;width:22px;height:22px;border-radius:50%;background:${AM};border:4px solid ${T}"></div>
    <div style="position:absolute;left:60px;top:330px;width:180px;height:252px">${lic(o)}</div></div>`;
  return `<div class="p" style="background:${LILA}">${tags('ELIGE UNA', 'CIVIL')}
  ${titulo(`¿Qué tipo de <span class="is" style="color:#fff">firmadora</span> eres? Elige una puerta:`, 120, 62)}
  ${puerta(52, 'A', 'firmo y luego leo 🙈', '#fff', { cara: 'risa', izq: 'abajo', der: 'pluma' })}
  ${puerta(390, 'B', 'leo la mitad y le confío 🤞', AM, { cara: 'preocupa', izq: 'mejilla', der: 'papel' })}
  ${puerta(728, 'C', 'leo, pregunto y pido mi copia 💅', VERDE, { cara: 'orgullo', izq: 'cintura', der: 'carpeta', fx: ['chispas'] })}
  ${dato('Seas A, B o C: <b>nunca es tarde para ser C</b>. Lee, pregunta lo que no entiendas y quédate siempre con una copia firmada.', 104)}
  ${cta('comenta tu letra 👇', 330, AM, 60)}${fin()}</div>`; },

// 4 ─ Propósitos 2027 (imaginar el futuro + compromiso pequeño)
'04-propositos-2027': () => { const item = (y, txt, hecho) => `<div class="ab g" style="left:90px;top:${y}px;width:600px;font-size:44px;color:${T};z-index:4;display:flex;gap:18px;align-items:center"><span style="width:50px;height:50px;border:5px solid ${T};border-radius:10px;background:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:44px;color:#1E8A4C;flex:none">${hecho ? '✔' : ''}</span>${txt}</div>`;
  return `<div class="p" style="background:${VERDE}">${confeti(0, 240, 1080, 900, 22)}${tags('2027', 'TODAS LAS ÁREAS')}
  ${titulo(`Imagina que es diciembre de 2027 <span class="is" style="color:${VINO}">y ya hiciste esto:</span>`, 120, 60)}
  <div class="ab" style="left:52px;top:330px;width:680px;height:660px;background:#FFFDF6;border:5px solid ${T};border-radius:20px;box-shadow:8px 8px 0 ${T};z-index:3;transform:rotate(-1deg);background-image:repeating-linear-gradient(transparent 0 92px,#E7DCCB 92px 95px)"></div>
  ${item(370, 'junté mis papeles en una carpeta', true)}${item(465, 'guardé copias en la nube', true)}${item(560, 'leí antes de firmar (¡todo!)', true)}${item(655, 'le pregunté a una abogada a tiempo', true)}${item(750, 'hice mi testamento', false)}${item(845, '…', false)}
  ${MON(720, 470, 340, { cara: 'feliz', izq: 'arriba', der: 'arriba', salto: true, fx: ['chispas'] })}
  <div class="ab g" style="left:740px;top:340px;width:300px;font-size:42px;color:${T};z-index:5;transform:rotate(5deg)">¿se siente<br>bonito, verdad? 🥹</div>
  ${dato('Empieza por <b>una sola cosa</b> en enero: junta tus documentos importantes en una carpeta. Son 20 minutos que te ahorran días.', 104, '✔ tu primer paso:')}
  ${fin()}</div>`; },

// 5 ─ Ponerle nombre a la emoción (psicología)
'05-nombre-emocion': () => { const em = (x, y, emo, txt, bg, r) => `<div class="ab" style="left:${x}px;top:${y}px;width:250px;height:190px;background:${bg};border:5px solid ${T};border-radius:95px;box-shadow:6px 6px 0 ${T};transform:rotate(${r}deg);z-index:3;text-align:center"><div style="font-size:70px;margin-top:14px">${emo}</div><div class="g" style="font-size:38px;color:${T}">${txt}</div></div>`;
  return `<div class="p" style="background:${AMAR}">${tags('PSICOLOGÍA', 'TERNURITA')}
  ${titulo(`Lo que sientes cuando te llega <span class="is" style="color:${VINO}">un papel legal</span> tiene nombre:`, 120, 58)}
  ${em(60, 340, '😨', 'miedo', '#fff', -5)}${em(780, 340, '😳', 'vergüenza', ROSA, 5)}${em(40, 640, '😤', 'enojo', CORAL, 4)}${em(800, 640, '😵‍💫', 'confusión', LILA, -4)}
  ${MON(330, 380, 420, { cara: 'tierna', izq: 'abrazo', der: 'abrazo', fx: ['corazones'] })}
  <div class="ab g" style="left:0;right:0;top:960px;text-align:center;font-size:50px;color:${T};z-index:5">…y todas son normales 🤍</div>
  ${dato('Ponerle nombre a lo que sientes ayuda a pensar con más claridad. Después, <b>un paso a la vez</b>: leer, anotar fechas y preguntar.', 104, '🧠 dato de psicología:')}
  ${fin()}</div>`; },

// 6 ─ Dos caminos después de un choque (contraste A/B)
'06-dos-caminos-choque': () => { const lado = (x, bg, titulo2, pasos, o, final, colorF) => caja(x, 300, 476, 700, bg, `<div class="ab br" style="left:0;right:0;top:18px;text-align:center;font-size:36px;color:${T}">${titulo2}</div>
    <div class="ab g" style="left:22px;right:22px;top:74px;font-size:36px;line-height:1.25;color:${T};z-index:5">${pasos}</div>${mini(130, 290, 220, o)}
    <div class="ab br" style="left:16px;right:16px;bottom:16px;text-align:center;font-size:32px;color:#fff;background:${colorF};border:4px solid ${T};border-radius:18px;padding:8px;z-index:6">${final}</div>`);
  return `<div class="p" style="background:${ROSA}">${tags('DOS CAMINOS', 'CIVIL · PENAL')}
  ${titulo(`Mismo choque, <span class="is" style="color:#fff">dos finales distintos:</span>`, 120, 64)}
  ${lado(52, '#E8E4F0', 'CAMINO A 😬', '“no pasa nada, ahí nos arreglamos”<br>se va sin datos', { cara: 'preocupa', izq: 'mejilla', der: 'cel', fx: ['sudor'] }, 'semanas de vueltas', '#8A7FA8')}
  ${lado(552, AM, 'CAMINO B 😎', 'fotos 📸, datos y seguro de la otra persona 🪪, no firma nada sin leer', { cara: 'orgullo', lentes: true, izq: 'cintura', der: 'cel', fx: ['chispas'] }, 'todo en orden ✨', '#1E8A4C')}
  ${boom(540, 330, 60, '#fff', 'VS', 38, -8)}
  ${dato('Después de un choque: <b>toma fotos, pide los datos y el seguro de la otra persona</b>, llama a tu aseguradora y no firmes nada que no entiendas.', 104)}
  ${fin()}</div>`; },
};

(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  for (const [n, f] of Object.entries(PIEZAS)) {
    if (process.argv[2] && !n.startsWith(process.argv[2])) continue;
    await p.setContent(`<html><head>${css}</head><body>${defs}${f()}</body></html>`); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
    await p.screenshot({ path: `${OUT}${n}.png` }); console.log(n);
  }
  await b.close();
})();
