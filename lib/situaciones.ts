// Situaciones en palabras de la gente, no en ramas del derecho: nadie llega diciendo
// “tengo un asunto civil”, llega diciendo “no me regresan mi depósito”.
// Áreas que atiende la abogada: penal, civil y familiar.

// Cada área tiene su pigmento mexicano, como las pestañas de color de los expedientes de un despacho.
export const AREA: Record<string, { pigmento: string; color: string; vivo: string; fondo: string }> = {
  Penal: { pigmento: 'Añil', color: '#283C73', vivo: '#283C73', fondo: '#ECEEF5' },
  Familiar: { pigmento: 'Cempasúchil', color: '#9A5A0E', vivo: '#D9891C', fondo: '#FCF2E3' },
  Civil: { pigmento: 'Jade', color: '#1D6363', vivo: '#1D6363', fondo: '#E6F0EF' },
  Otro: { pigmento: 'Tinta', color: '#3A362F', vivo: '#8A8170', fondo: '#F2EEE6' },
};
export const area = (a: string | null | undefined) => AREA[a ?? ''] ?? AREA.Otro;
// Variables CSS para pintar la pestaña de color de un renglón o citatorio.
export const pestana = (a: string | null | undefined) => ({ '--pestana': area(a).vivo, '--pestana-texto': area(a).color, '--pestana-fondo': area(a).fondo }) as Record<string, string>;

export interface Situacion { id: string; area: string; frase: string; ejemplo: string; guia: string[] }

export const SITUACIONES: Situacion[] = [
  { id: 'acusado', area: 'Penal', frase: 'Me denunciaron o me citaron a declarar', ejemplo: 'Citatorio del Ministerio Público, detención de un familiar',
    guia: ['El citatorio o cualquier papel que te hayan entregado', 'Antes de ir a declarar o firmar algo, habla con tu abogada', 'Qué pasó, cuándo y quién más estaba'] },
  { id: 'victima', area: 'Penal', frase: 'Fui víctima de un delito', ejemplo: 'Robo, fraude, amenazas, lesiones',
    guia: ['Número de carpeta de investigación, si ya denunciaste', 'Fotos, mensajes, recibos o nombres de testigos', 'Si estás en peligro ahora mismo, primero llama al 911'] },
  { id: 'familia', area: 'Familiar', frase: 'Me separo, pensión o custodia', ejemplo: 'Divorcio, pensión alimenticia, convivencias, violencia familiar',
    guia: ['Actas de matrimonio o nacimiento que tengas', 'Lo que ganan tú y la otra persona, aunque sea aproximado', 'Fechas clave: cuándo se separaron, desde cuándo no hay apoyo'] },
  { id: 'deuda', area: 'Civil', frase: 'Una deuda, un contrato o una herencia', ejemplo: 'Pagarés, compraventas, testamentos, intestados',
    guia: ['Contratos, pagarés o recibos', 'Mensajes o correos sobre el acuerdo', 'Fechas y montos que estén en juego'] },
  { id: 'renta', area: 'Civil', frase: 'Problemas con la renta o el depósito', ejemplo: 'Desalojo, depósito, contrato de arrendamiento',
    guia: ['Contrato de renta, aunque esté vencido', 'Comprobantes de pago o transferencias', 'Fotos del inmueble y mensajes con la otra parte'] },
];
export const OTRA: Situacion = { id: 'otro', area: 'Otro', frase: 'Otra cosa, o no sé cómo se llama', ejemplo: 'Cuéntalo con tus palabras',
  guia: ['Los papeles que tengas sobre el tema (foto del celular basta)', 'Fechas importantes, aunque sean aproximadas', 'Tus 3 preguntas más urgentes, escritas'] };

export function situacionesPara(areas: string[]): Situacion[] {
  return [...SITUACIONES.filter((s) => areas.includes(s.area)), OTRA];
}

// El tema de la cita empieza con el área («Penal: …»); de ahí sale el color de su expediente.
export function areaDeTema(topic: string | null | undefined): string | null {
  const a = topic?.split(':')[0]?.trim();
  return a && AREA[a] ? a : null;
}
