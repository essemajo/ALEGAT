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
  const b = BR[tipo]; const manga = `<path d="${b.d}" fill="none" stroke="${C.tinta}" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"/><path d="${b.d}" fill="none" stroke="var(--saco)" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/>`;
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
const lic = ({ izq = 'abajo', der = 'abajo', cara = 'sonrie', salto = false, piernas, lentes = false, tilt = 0, fx = [], saco = C.vino, pijama = false, peinado = 'rizos', piel = C.piel, pelo = C.pelo, sueter = false } = {}) => {
  const a = brazo(izq, true), b = brazo(der, false);
  const rizos = [[96,96,20],[110,70,20],[136,56,21],[164,56,21],[190,70,20],[204,96,20],[90,124,18],[210,124,18],[92,150,17],[208,150,17],[100,172,15],[200,172,15],[122,62,14],[178,62,14],[150,50,16]];
  const T = `transform="rotate(${tilt} 150 190)"`;
  const cuerpo = (pijama || sueter)
    ? `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}" ${L}/>${[[120,240],[176,236],[150,280],[110,310],[190,300],[146,330]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fff" opacity=".8"/>`).join('')}<path d="M130 200 q20 18 40 0" fill="none" ${L}/>`
    : `<path d="M96 212 Q150 186 204 212 L222 352 H78 Z" fill="${saco}" ${L}/><path d="M130 200 L150 250 L170 200 Z" fill="#1E1A18" ${L}/><path d="M130 200 L118 262 L146 244 M170 200 L182 262 L154 244" fill="none" ${L}/><circle cx="182" cy="236" r="5" fill="${C.mostaza}"/>`;
  return `<svg viewBox="0 0 300 420" width="100%" height="100%" overflow="visible" style="--saco:${saco};--piel:${piel}"><g filter="url(#lapiz)">
  ${PIERNAS[piernas || (salto ? 'salto' : 'parada')]}
  <g ${T}>${peinado === 'bob' ? `<path d="M88 150 Q80 70 150 64 Q220 70 212 150 Q214 186 190 190 L110 190 Q86 186 88 150 Z" fill="${pelo}" ${L}/>` : peinado === 'chongo' ? `<circle cx="150" cy="70" r="30" fill="${pelo}" ${L}/>` : rizos.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pelo}" ${L}/>`).join('')}</g>
  <rect x="140" y="170" width="20" height="30" fill="var(--piel)" ${L}/>
  ${a.frente ? '' : a.svg}${b.frente ? '' : b.svg}
  ${cuerpo}
  <g ${T}><circle cx="150" cy="134" r="50" fill="var(--piel)" ${L}/>
  ${peinado === 'bob' ? `<path d="M100 120 Q104 80 150 78 Q196 80 200 120 Q176 104 150 112 Q124 104 100 120 Z" fill="${pelo}" ${L}/>` : peinado === 'chongo' ? `<path d="M100 118 Q110 80 150 82 Q190 80 200 118 Q150 96 100 118 Z" fill="${pelo}" ${L}/>` : [[106,110,16],[194,110,16],[118,92,15],[182,92,15],[150,84,17],[134,86,13],[166,86,13]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${pelo}" ${L}/>`).join('')}
  ${peinado === 'rizos' ? `<circle cx="102" cy="150" r="7" fill="none" stroke="#9aa0a6" stroke-width="3"/><circle cx="198" cy="150" r="7" fill="none" stroke="#9aa0a6" stroke-width="3"/>` : ''}
  <circle cx="120" cy="148" r="8" fill="#F29C8F" opacity=".6"/><circle cx="180" cy="148" r="8" fill="#F29C8F" opacity=".6"/>
  ${CARAS[cara]}
  ${lentes ? `<path d="M116 122 h68" ${L}/><rect x="114" y="120" width="30" height="20" rx="8" fill="${C.tinta}"/><rect x="156" y="120" width="30" height="20" rx="8" fill="${C.tinta}"/>` : ''}
  ${fx.map(f => FX[f]).join('')}</g>
  ${a.frente ? a.svg : ''}${b.frente ? b.svg : ''}
  </g></svg>`;
};
module.exports = { lic, C, L, BR, CARAS };
