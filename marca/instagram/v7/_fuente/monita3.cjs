// La monita de Ampara v2: muchas más poses, caras, piernas, efectos y ropa
const C = { vino: '#6B1E2E', crema: '#F4EEE3', tinta: '#2A2420', mostaza: '#E2A93B', anil: '#2B3F7A', rosa: '#F3C6BD', piel: '#E7B595', pelo: '#3A2418', verde: '#7FA36B', rojo: '#D6402C' };
const L = `stroke="${C.tinta}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"`;
const dedo = (d, w = 13) => `<path d="${d}" fill="none" stroke="${C.tinta}" stroke-width="${w}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--piel)" stroke-width="${w - 7}" stroke-linecap="round"/>`;
const BR = {
  abajo: { d: 'M200 214 Q226 264 218 312', h: [218, 316] },
  cintura: { d: 'M200 214 Q250 250 208 290', h: [206, 292] },
  cruzado: { d: 'M200 214 Q212 280 116 268', h: [114, 268], frente: 1 },
  mejilla: { d: 'M200 214 C246 200 236 160 190 152', h: [188, 152], frente: 1 },
  arriba: { d: 'M200 214 L246 124', h: [248, 116] },
  senala: { d: 'M200 214 L264 160', h: [268, 156], extra: `<path d="M272 150 l16 -14" ${L} stroke-width="7"/>` },
  frente: { d: 'M200 214 C250 196 230 112 170 104', h: [168, 104], frente: 1 },
  cafe: { d: 'M200 214 C238 238 228 190 190 180', h: [188, 180], frente: 1, antes: `<path d="M136 148 h44 v40 q0 12 -12 12 h-20 q-12 0 -12 -12 z" fill="#fff" ${L}/><path d="M136 158 q-14 0 -14 12 t14 12" fill="none" ${L}/>` },
  lupa: { d: 'M200 214 L256 192', h: [258, 190], extra: `<path d="M262 184 l18 -20" ${L} stroke-width="8"/><circle cx="294" cy="146" r="26" fill="rgba(255,255,255,.55)" ${L} stroke-width="6"/>` },
  pluma: { d: 'M200 214 Q244 232 246 190', h: [246, 190], extra: `<path d="M244 186 l20 -60 l10 4 l-22 58 z" fill="${C.mostaza}" ${L}/>` },
  papel: { d: 'M200 214 Q246 236 242 182', h: [242, 182], antes: `<g transform="rotate(8 262 140)"><rect x="232" y="96" width="62" height="82" rx="3" fill="#fff" ${L}/><path d="M242 112 h40 M242 124 h40 M242 136 h32 M242 148 h40 M242 160 h22" stroke="#9a8f84" stroke-width="3" stroke-linecap="round"/></g>` },
  cel: { d: 'M200 214 Q246 238 232 184', h: [232, 184], antes: `<rect x="220" y="132" width="30" height="52" rx="6" fill="${C.tinta}"/><rect x="224" y="138" width="22" height="38" rx="2" fill="#8FD19E"/>` },
  pulgar: { d: 'M200 214 Q252 232 244 188', h: [244, 186], post: dedo('M246 176 l3 -22') },
  palma: { d: 'M200 214 Q232 252 262 222', h: [264, 218], post: dedo('M258 208 l-4 -14', 10) + dedo('M266 206 l0 -15', 10) + dedo('M274 210 l5 -12', 10) },
  boca: { d: 'M200 214 C240 240 214 178 164 166', h: [160, 164], frente: 1 },
  barbilla: { d: 'M200 214 C224 266 196 214 166 186', h: [164, 184], frente: 1 },
  aplaude: { d: 'M200 214 Q220 272 162 238', h: [160, 236], frente: 1 },
  corazon: { d: 'M200 214 Q262 150 168 66', h: [164, 64], frente: 1 },
  megafono: { d: 'M200 214 Q248 214 236 172', h: [236, 170], antes: `<path d="M240 166 L296 120 L306 204 L244 180 Z" fill="${C.mostaza}" ${L}/><ellipse cx="301" cy="162" rx="8" ry="42" fill="#fff" ${L}/>` },
  palomitas: { d: 'M200 214 Q226 270 184 264', h: [182, 264], frente: 1, antes: `${[[138,222],[154,212],[170,220],[186,212],[200,224],[148,232],[192,234]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#FFF6D8" ${L}/>`).join('')}<path d="M132 228 L206 228 L196 302 L142 302 Z" fill="#fff" ${L}/><path d="M150 230 l4 70 M168 230 v72 M186 230 l-4 70" stroke="${C.rojo}" stroke-width="7"/>` },
  saluda: { d: 'M200 214 Q254 198 248 126', h: [248, 120], post: dedo('M240 110 l-3 -14', 10) + dedo('M248 106 v-16', 10) + dedo('M256 110 l4 -13', 10) + `<path d="M272 104 q10 12 0 24 M284 96 q14 18 0 38" fill="none" stroke="${C.tinta}" stroke-width="3.6" stroke-linecap="round"/>` },
  alto: { d: 'M200 214 Q248 226 228 176', h: [228, 172], post: `<ellipse cx="228" cy="164" rx="17" ry="20" fill="var(--piel)" ${L}/>` + dedo('M216 152 v-14', 10) + dedo('M226 148 v-16', 10) + dedo('M236 148 v-15', 10) + dedo('M244 156 l4 -11', 9) },
  carpeta: { d: 'M200 214 Q228 266 162 262', h: [160, 262], frente: 1, antes: `<g transform="rotate(-6 155 250)"><rect x="104" y="206" width="96" height="78" rx="5" fill="${C.mostaza}" ${L}/><path d="M104 206 h30 l6 -8 h24 l4 8" fill="${C.mostaza}" ${L}/><text x="152" y="236" text-anchor="middle" font-family="Gaegu" font-weight="700" font-size="17" fill="${C.tinta}">MIS DOCS</text></g>` },
  hombro: { d: 'M200 214 Q248 192 292 204', h: [296, 206] },
  mano: { d: 'M200 214 Q236 268 262 300', h: [266, 304] },
  abrazo: { d: 'M200 214 C260 230 250 280 168 268', h: [164, 268], frente: 1 },
  portafolio: { d: 'M200 214 Q226 264 218 312', h: [218, 316], post: `<rect x="196" y="322" width="62" height="44" rx="6" fill="#5A3A22" ${L}/><path d="M216 322 v-8 h22 v8" fill="none" ${L}/>` },
};
const brazo = (tipo, izq) => {
  const b = BR[tipo]; const manga = `<path d="${b.d}" fill="none" stroke="${C.tinta}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${b.d}" fill="none" stroke="var(--manga,var(--saco))" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`;
  const g = `${b.antes || ''}${manga}${b.extra || ''}<circle cx="${b.h[0]}" cy="${b.h[1]}" r="11.5" fill="var(--piel)" ${L}/>${b.post || ''}`;
  return { svg: izq ? `<g transform="translate(300 0) scale(-1 1)">${g.replace('<text x="152"', '<text transform="translate(304 0) scale(-1 1)" x="152"')}</g>` : g, frente: !!b.frente };
};
const ojo = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="6" fill="${C.tinta}"/>`;
const corazonP = (x, y, s = 1, c = C.rojo) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-12 -4 -6 -14 0 -7 C6 -14 12 -4 0 6 Z" fill="${c}"/>`;
const CARAS = {
  sonrie: `${ojo(132, 130)}${ojo(168, 130)}<path d="M136 154 q14 14 28 0" fill="#B5403F" ${L}/>`,
  feliz: `<path d="M124 132 q8 -10 16 0 M160 132 q8 -10 16 0" fill="none" ${L}/><path d="M130 150 q20 26 40 0 z" fill="#B5403F" ${L}/>`,
  shock: `<circle cx="132" cy="128" r="10" fill="#fff" ${L}/><circle cx="168" cy="128" r="10" fill="#fff" ${L}/><circle cx="132" cy="129" r="4" fill="${C.tinta}"/><circle cx="168" cy="129" r="4" fill="${C.tinta}"/><path d="M120 108 q12 -10 22 -2 M158 106 q10 -8 22 2" fill="none" ${L}/><ellipse cx="150" cy="160" rx="9" ry="12" fill="#7a2a2a" ${L}/>`,
  ceja: `<path d="M124 130 h16 M160 130 h16" ${L}/><circle cx="136" cy="133" r="3.5" fill="${C.tinta}"/><circle cx="172" cy="133" r="3.5" fill="${C.tinta}"/><path d="M122 118 l18 2 M158 110 q10 -8 20 0" fill="none" ${L}/><path d="M138 158 q12 4 24 -6" fill="none" ${L}/>`,
  piensa: `<path d="M124 132 q8 -6 16 0 M160 132 q8 -6 16 0" fill="none" ${L}/><path d="M140 160 q10 -4 20 0" fill="none" ${L}/>`,
  sorbe: `<path d="M124 130 q8 6 16 0 M160 130 q8 6 16 0" fill="none" ${L}/>`,
  harta: `<path d="M124 132 h16 M160 132 h16" ${L}/><path d="M140 160 h20" ${L}/>`,
  preocupa: `<circle cx="134" cy="132" r="4" fill="${C.tinta}"/><circle cx="166" cy="132" r="4" fill="${C.tinta}"/><path d="M122 120 l18 -8 M178 120 l-18 -8" fill="none" ${L}/><path d="M134 160 q4 -5 8 0 t8 0 t8 0 t8 0" fill="none" ${L}/>`,
  guino: `<path d="M124 132 q8 4 16 0" fill="none" ${L}/>${ojo(168, 130)}<path d="M158 114 q10 -6 20 0" fill="none" ${L}/><path d="M134 152 q16 16 32 -2" fill="#B5403F" ${L}/>`,
  llora: `<path d="M124 128 q8 6 16 0 M160 128 q8 6 16 0" fill="none" ${L}/><path d="M122 116 l16 -6 M178 116 l-16 -6" fill="none" ${L}/><path d="M130 136 q-6 22 0 40 M170 136 q6 22 0 40" fill="none" stroke="#6FB7E8" stroke-width="7" stroke-linecap="round"/><path d="M136 164 q14 -14 28 0 q-14 6 -28 0z" fill="#7a2a2a" ${L}/>`,
  enamora: `${corazonP(132, 130, 1.25)}${corazonP(168, 130, 1.25)}<path d="M132 150 q18 22 36 0 z" fill="#B5403F" ${L}/>`,
  enojada: `<path d="M120 114 l20 9 M180 114 l-20 9" ${L} stroke-width="5"/>${ojo(134, 132)}${ojo(166, 132)}<path d="M136 164 q14 -10 28 0" fill="none" ${L}/>`,
  sospecha: `<path d="M122 124 h20 M158 124 h20" ${L} stroke-width="5"/><path d="M124 130 h16 M160 130 h16" ${L}/><circle cx="137" cy="134" r="3.5" fill="${C.tinta}"/><circle cx="173" cy="134" r="3.5" fill="${C.tinta}"/><path d="M142 160 h16 l6 -4" fill="none" ${L}/>`,
  risa: `<path d="M124 122 l13 7 l-13 7 M176 122 l-13 7 l13 7" fill="none" ${L}/><path d="M128 148 h44 q-4 26 -22 26 q-18 0 -22 -26 z" fill="#7a2a2a" ${L}/><path d="M138 166 q12 -6 24 0" fill="none" stroke="#E07C7C" stroke-width="5"/>`,
  cansada: `<path d="M124 130 h16 M160 130 h16" ${L}/><path d="M126 134 q6 3 12 0 M162 134 q6 3 12 0" fill="${C.tinta}" ${L}/><path d="M124 142 q8 5 16 0 M160 142 q8 5 16 0" fill="none" stroke="#8b6a7a" stroke-width="3"/><ellipse cx="150" cy="162" rx="6" ry="8" fill="#7a2a2a" ${L}/>`,
  muerta: `<path d="M126 122 l12 12 M138 122 l-12 12 M162 122 l12 12 M174 122 l-12 12" ${L}/><path d="M138 158 h24" ${L}/><path d="M150 158 q0 12 8 12 q6 0 6 -10" fill="#E07C7C" ${L}/>`,
  orgullo: `<path d="M124 132 q8 -6 16 0 M160 132 q8 -6 16 0" fill="none" ${L}/><path d="M122 116 q9 -6 18 -2 M160 114 q9 -4 18 2" fill="none" ${L}/><path d="M136 154 q16 10 30 -4" fill="none" ${L}/>`,
  grito: `<circle cx="134" cy="122" r="5" fill="${C.tinta}"/><circle cx="166" cy="122" r="5" fill="${C.tinta}"/><ellipse cx="150" cy="158" rx="15" ry="20" fill="#7a2a2a" ${L}/><path d="M140 168 q10 -6 20 0" fill="none" stroke="#E07C7C" stroke-width="5"/>`,
  tierna: `<circle cx="134" cy="130" r="9" fill="${C.tinta}"/><circle cx="166" cy="130" r="9" fill="${C.tinta}"/><circle cx="137" cy="126" r="3.4" fill="#fff"/><circle cx="169" cy="126" r="3.4" fill="#fff"/><path d="M142 154 q8 7 16 0" fill="none" ${L}/>`,
};
const FX = {
  sudor: `<path d="M214 92 q-10 16 0 20 q10 -4 0 -20z" fill="#8CCBF0" ${L} stroke-width="2.6"/>`,
  corazones: `${corazonP(56, 70, 2.2)}${corazonP(250, 56, 1.8)}${corazonP(238, 18, 1.2, '#F08AA0')}`,
  zzz: `<text x="214" y="62" font-family="Gaegu" font-weight="700" font-size="34" fill="${C.tinta}">z</text><text x="236" y="38" font-family="Gaegu" font-weight="700" font-size="44" fill="${C.tinta}">Z</text>`,
  chispas: ['M48 60 l6 -16 l6 16 l16 6 l-16 6 l-6 16 l-6 -16 l-16 -6 z', 'M240 30 l4 -11 l4 11 l11 4 l-11 4 l-4 11 l-4 -11 l-11 -4 z', 'M262 100 l3 -8 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 z'].map(d => `<path d="${d}" fill="${C.mostaza}" ${L} stroke-width="2.4"/>`).join(''),
  pregunta: `<text x="222" y="70" font-family="Gaegu" font-weight="700" font-size="64" fill="${C.tinta}" transform="rotate(12 240 50)">?</text>`,
  enojo: `<path d="M206 72 l8 8 M226 72 l-8 8 M206 96 l8 -8 M226 96 l-8 -8" stroke="${C.rojo}" stroke-width="5" stroke-linecap="round"/>`,
  sonrojo: `<path d="M112 146 l6 -6 M120 148 l6 -6 M174 146 l6 -6 M182 148 l6 -6" stroke="#E0707A" stroke-width="3" stroke-linecap="round"/>`,
};
const PIERNAS = {
  parada: `<path d="M110 352 V396 M190 352 V396" ${L} stroke-width="10"/><path d="M96 398 h26 M178 398 h26" ${L} stroke-width="12"/>`,
  salto: `<path d="M112 350 L94 376 L112 392 M188 350 L206 376 L188 392" fill="none" ${L} stroke-width="10"/><path d="M100 396 h22 M178 396 h22" ${L} stroke-width="12"/>`,
  corre: `<path d="M114 350 L84 372 L62 360 M186 350 L206 394" fill="none" ${L} stroke-width="10"/><path d="M52 352 l-4 16 M198 398 h26" ${L} stroke-width="12"/><path d="M20 300 h34 M12 326 h30 M26 352 h20" stroke="${C.tinta}" stroke-width="3.6" stroke-linecap="round" opacity=".6"/>`,
  sentada: `<path d="M112 352 v30 M188 352 v30" ${L} stroke-width="10"/><ellipse cx="108" cy="388" rx="16" ry="9" fill="${C.tinta}"/><ellipse cx="192" cy="388" rx="16" ry="9" fill="${C.tinta}"/>`,
  cruzadas: `<path d="M122 352 L176 396 M178 352 L124 396" ${L} stroke-width="10"/><path d="M168 398 h26 M106 398 h26" ${L} stroke-width="12"/>`,
};
const lic = ({ izq = 'abajo', der = 'abajo', cara = 'sonrie', salto = false, piernas, lentes = false, tilt = 0, fx = [], saco = C.vino, pijama = false, peinado = 'rizos', piel = C.piel, pelo = C.pelo, sueter = false, ropa, mechas, monos = '#D6283A', aretes, arrugas = false, labial, rubor = .6, saco2 = '#1E1A18', zapatos, collar, barba } = {}) => {
  const a = brazo(izq, true), b = brazo(der, false);
  const rizos = [[96,96,20],[110,70,20],[136,56,21],[164,56,21],[190,70,20],[204,96,20],[90,124,18],[210,124,18],[92,150,17],[208,150,17],[100,172,15],[200,172,15],[122,62,14],[178,62,14],[150,50,16]];
  const T = `transform="rotate(${tilt} 150 190)"`;
  const torso = `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}" ${L}/>`;
  const ROPA = {
    blusa: `${torso}<path d="M128 200 q22 22 44 0" fill="none" ${L}/>`,
    tirantes: `${''}<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="var(--piel)" ${L}/><path d="M104 226 Q150 214 196 226 L222 352 H78 Z" fill="${saco}" ${L}/><path d="M116 226 l6 -20 M184 226 l-6 -20" ${L} stroke-width="5"/>${[0,1,2,3,4,5].map(i => `<path d="M${92 + i*2} ${250 + i*18} H${208 - i*2}" stroke="#fff" stroke-width="2" opacity=".35"/>`).join('')}`,
    vaquera: `${torso}<path d="M104 214 Q150 232 196 214 L200 246 Q150 262 100 246 Z" fill="${saco}" ${L}/>${[[118,232],[182,232]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#E58FA2"/><circle cx="${x}" cy="${y}" r="3" fill="#C0566E"/><path d="M${x-12} ${y+4} q6 -4 8 2 M${x+12} ${y+4} q-6 -4 -8 2" stroke="#7FA36B" stroke-width="3" fill="none"/>`).join('')}<path d="M150 210 V352" ${L} stroke-width="2.4"/>${[262,290,318].map(y => `<circle cx="157" cy="${y}" r="3" fill="#B9A58C"/>`).join('')}`,
    encaje: `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="var(--piel)" ${L}/><path d="M104 226 Q150 214 196 226 L222 352 H78 Z" fill="${saco}" ${L}/><path d="M116 226 l6 -20 M184 226 l-6 -20" ${L} stroke-width="4"/>${[[120,262],[176,250],[148,300],[108,322],[192,318]].map(([x,y]) => `<path d="M${x} ${y-12} q12 0 12 12 q0 12 -12 12 q-6 0 -6 -6 q0 -6 6 -6" fill="none" stroke="#6E6762" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="3" fill="#6E6762"/>`).join('')}<path d="M110 236 q40 14 80 0" fill="none" stroke="#6E6762" stroke-width="2.4" stroke-dasharray="5 5"/>`,
    tejido: `${torso}${Array.from({length:7},(_,r)=>Array.from({length:7},(_,c)=>`<path d="M${100+c*17+(r%2)*8} ${222+r*18} q4 -5 8 0" fill="none" stroke="#D9CCB8" stroke-width="2.4"/>`).join('')).join('')}<path d="M128 200 q22 18 44 0" fill="none" ${L}/>${[[112,300],[188,286],[130,336],[176,330]].map(([x,y]) => `<path d="M${x-8} ${y-5} l8 5 l-8 5z M${x+8} ${y-5} l-8 5 l8 5z" fill="#7A2236"/>`).join('')}`,
    camisa: `${torso}<path d="M126 200 L150 226 L136 238 L118 210 Z M174 200 L150 226 L164 238 L182 210 Z" fill="#fff" ${L}/><path d="M150 226 V352" ${L} stroke-width="2.4"/>${[256,286,316].map(y => `<circle cx="157" cy="${y}" r="3.4" fill="#fff"/>`).join('')}`,
    bicolor: `${torso}<path d="M84 302 L222 302 L222 352 H78 Z" fill="${saco2}" ${L}/><path d="M98 214 Q150 192 202 214 L204 236 Q150 222 96 236 Z" fill="${saco2}" ${L}/><path d="M132 204 q18 14 36 0" fill="none" ${L}/>`,
  };
  const cuerpo = ropa ? ROPA[ropa] : (pijama || sueter)
    ? `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}" ${L}/>${[[120,240],[176,236],[150,280],[110,310],[190,300],[146,330]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".8"/>`).join('')}<path d="M130 200 q20 18 40 0" fill="none" ${L}/>`
    : `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}" ${L}/><path d="M130 200 L150 250 L170 200 Z" fill="#1E1A18" ${L}/><path d="M130 200 L118 262 L146 244 M170 200 L182 262 L154 244" fill="none" ${L}/><circle cx="182" cy="236" r="5" fill="${C.mostaza}"/>`;
  return `<svg viewBox="0 0 300 420" width="100%" height="100%" overflow="visible" style="--saco:${saco};--piel:${piel};${ropa === 'tirantes' || ropa === 'encaje' ? '--manga:' + piel : ''}"><g filter="url(#lapiz)">
  ${PIERNAS[piernas || (salto ? 'salto' : 'parada')]}${zapatos ? '' : ''}
  <g ${T}>${peinado === 'largo' ? `<path d="M96 120 Q84 60 150 60 Q216 60 204 120 Q222 200 214 262 Q222 296 196 318 Q206 280 184 250 L116 250 Q94 280 104 318 Q78 296 86 262 Q78 200 96 120 Z" fill="${pelo}" ${L}/>${mechas ? `<path d="M92 170 q-6 60 10 120 M208 170 q6 60 -10 120 M100 200 q-4 40 8 80 M200 200 q4 40 -8 80" fill="none" stroke="${mechas}" stroke-width="7" stroke-linecap="round" opacity=".85"/>` : ''}` : peinado === 'cola' ? `<path d="M186 112 q40 10 34 60 q-6 30 -26 40 q14 -40 -8 -70z" fill="${pelo}" ${L}/>` : peinado === 'coletas' ? `${[[104,78],[196,78]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="13" fill="${pelo}" ${L}/><circle cx="${x + (x<150?-12:12)}" cy="${y-8}" r="10" fill="${pelo}" ${L}/><path d="M${x-22} ${y-30} l22 12 l-22 12z M${x+22} ${y-30} l-22 12 l22 12z" fill="${monos}" ${L} stroke-width="2.4"/><circle cx="${x}" cy="${y-18}" r="5" fill="#F2C14E" ${L} stroke-width="2"/>`).join('')}` : peinado === 'corto' ? `<path d="M98 132 Q90 74 150 70 Q210 74 202 132 Q206 160 194 168 L106 168 Q94 160 98 132 Z" fill="${pelo}" ${L}/>` : peinado === 'bob' ? `<path d="M88 150 Q80 70 150 64 Q220 70 212 150 Q214 186 190 190 L110 190 Q86 186 88 150 Z" fill="${pelo}" ${L}/>` : peinado === 'chongo' ? `<circle cx="150" cy="70" r="30" fill="${pelo}" ${L}/>` : rizos.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pelo}" ${L}/>`).join('')}</g>
  <rect x="140" y="170" width="20" height="30" fill="var(--piel)" ${L}/>
  ${a.frente ? '' : a.svg}${b.frente ? '' : b.svg}
  ${cuerpo}
  ${collar ? `<path d="M126 206 q24 26 48 0" fill="none" stroke="${collar}" stroke-width="2.2"/><circle cx="150" cy="219" r="5" fill="${collar}" ${L} stroke-width="1.6"/>` : ''}
  <g ${T}><circle cx="150" cy="134" r="50" fill="var(--piel)" ${L}/>
  ${peinado === 'largo' ? `<path d="M150 82 Q112 82 100 112 Q96 140 104 176 Q112 130 128 104 Q140 92 150 90 Q160 92 172 104 Q188 130 196 176 Q204 140 200 112 Q188 82 150 82 Z" fill="${pelo}" ${L}/><path d="M150 84 V100" ${L} stroke-width="2.4"/>${mechas ? `<path d="M112 104 q-8 30 -4 62 M188 104 q8 30 4 62" fill="none" stroke="${mechas}" stroke-width="5" stroke-linecap="round" opacity=".85"/>` : ''}` : peinado === 'cola' ? `<path d="M100 122 Q104 80 150 80 Q196 80 200 122 Q176 100 150 100 Q124 100 100 122 Z" fill="${pelo}" ${L}/><path d="M150 82 V98" ${L} stroke-width="2.4"/>` : peinado === 'coletas' ? `<path d="M102 116 Q108 82 150 82 Q192 82 198 116 Q174 98 150 100 Q126 98 102 116 Z" fill="${pelo}" ${L}/><path d="M150 84 V98" ${L} stroke-width="2.4"/>${[[98,132,9],[202,132,9],[96,150,8],[204,150,8],[100,166,7],[200,166,7]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pelo}" ${L}/>`).join('')}` : peinado === 'corto' ? `<path d="M100 122 Q100 80 150 80 Q200 80 200 122 Q186 100 160 106 Q134 92 112 110 Q104 114 100 122 Z" fill="${pelo}" ${L}/>` : peinado === 'bob' ? `<path d="M100 120 Q104 80 150 78 Q196 80 200 120 Q176 104 150 112 Q124 104 100 120 Z" fill="${pelo}" ${L}/>` : peinado === 'chongo' ? `<path d="M100 118 Q110 80 150 82 Q190 80 200 118 Q150 96 100 118 Z" fill="${pelo}" ${L}/>` : [[106,110,16],[194,110,16],[118,92,15],[182,92,15],[150,84,17],[134,86,13],[166,86,13]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pelo}" ${L}/>`).join('')}
  ${(aretes || (peinado === 'rizos' ? '#9aa0a6' : '')) ? `<circle cx="102" cy="150" r="7" fill="none" stroke="${aretes || '#9aa0a6'}" stroke-width="3.4"/><circle cx="198" cy="150" r="7" fill="none" stroke="${aretes || '#9aa0a6'}" stroke-width="3.4"/>` : ''}
  ${arrugas ? `<path d="M110 128 l-8 -3 M110 134 l-8 2 M190 128 l8 -3 M190 134 l8 2 M124 152 q-4 8 0 14 M176 152 q4 8 0 14 M134 104 q16 -4 32 0" fill="none" stroke="#7a5a48" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>` : ''}
  <circle cx="120" cy="148" r="${rubor > .6 ? 11 : 8}" fill="#F29C8F" opacity="${rubor}"/><circle cx="180" cy="148" r="${rubor > .6 ? 11 : 8}" fill="#F29C8F" opacity="${rubor}"/>
  ${barba ? `<path d="M104 150 Q108 196 150 190 Q192 196 196 150 Q190 178 168 176 Q150 170 132 176 Q110 178 104 150 Z" fill="${barba}" opacity=".78" ${L} stroke-width="2.4"/>` : ''}
  ${labial ? CARAS[cara].replace(/#B5403F/g, labial) : CARAS[cara]}
  ${lentes === 'claros' ? `<rect x="112" y="116" width="34" height="28" rx="10" fill="rgba(255,255,255,.25)" stroke="${C.tinta}" stroke-width="5"/><rect x="154" y="116" width="34" height="28" rx="10" fill="rgba(255,255,255,.25)" stroke="${C.tinta}" stroke-width="5"/><path d="M146 126 h8 M112 124 l-10 -4 M188 124 l10 -4" ${L} stroke-width="4"/>` : ''}${lentes === true ? `<path d="M116 122 h68" ${L}/><rect x="114" y="120" width="30" height="20" rx="8" fill="${C.tinta}"/><rect x="156" y="120" width="30" height="20" rx="8" fill="${C.tinta}"/>` : ''}
  ${fx.map(f => FX[f]).join('')}</g>
  ${a.frente ? a.svg : ''}${b.frente ? b.svg : ''}
  </g></svg>`;
};
module.exports = { lic, C, L, BR, CARAS };
