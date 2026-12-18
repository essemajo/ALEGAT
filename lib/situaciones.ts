// Situaciones en palabras de la gente, no en ramas del derecho: nadie llega diciendo
// “tengo un asunto de arrendamiento”, llega diciendo “no me regresan mi depósito”.
export interface Situacion { area: string; frase: string; ejemplo: string; guia: string[] }

export const SITUACIONES: Situacion[] = [
  { area: 'Laboral', frase: 'Me despidieron o no me pagan', ejemplo: 'Finiquito, liquidación, renuncia forzada',
    guia: ['Contrato, recibos de nómina o depósitos', 'Fecha de entrada y fecha en que te separaron', 'Cualquier papel que te hayan pedido firmar (no firmes nada más todavía)'] },
  { area: 'Familiar', frase: 'Me separo, pensión o custodia', ejemplo: 'Divorcio, pensión alimenticia, convivencias',
    guia: ['Actas de matrimonio o nacimiento que tengas', 'Lo que ganan tú y la otra persona, aunque sea aproximado', 'Fechas clave: cuándo se separaron, desde cuándo no hay apoyo'] },
  { area: 'Arrendamiento', frase: 'Problemas con la renta o el depósito', ejemplo: 'Desalojo, depósito, contrato de renta',
    guia: ['Contrato de renta, aunque esté vencido', 'Comprobantes de pago o transferencias', 'Fotos del inmueble y mensajes con la otra parte'] },
  { area: 'Civil', frase: 'Una deuda, un contrato o una herencia', ejemplo: 'Pagarés, compraventas, testamentos',
    guia: ['Contratos, pagarés o recibos', 'Mensajes o correos sobre el acuerdo', 'Fechas y montos que estén en juego'] },
];
export const OTRA: Situacion = { area: 'Otro', frase: 'Otra cosa, o no sé cómo se llama', ejemplo: 'Cuéntalo con tus palabras',
  guia: ['Los papeles que tengas sobre el tema (foto del celular basta)', 'Fechas importantes, aunque sean aproximadas', 'Tus 3 preguntas más urgentes, escritas'] };

export function situacionesPara(areas: string[]): Situacion[] {
  return [...SITUACIONES.filter((s) => areas.includes(s.area)), OTRA];
}
