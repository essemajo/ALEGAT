// Reglas del negocio de la versión 1. Cambiar aquí, no en las pantallas.
export const PRICES = {
  firstConsult: 19900, // centavos MXN, IVA incluido: primera consulta de 30 min (ver promoMethod del proveedor de pagos)
  min30: 30000,
  min60: 50000,
} as const;

export const STATES_SERVED = ['Sonora', 'Baja California', 'Baja California Sur'] as const;
export const SERVED_TEXT = 'Sonora, Baja California (Tijuana) y Baja California Sur';
export const ALL_STATES = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero',
  'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla',
  'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas',
  'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas',
] as const;

export const SCHEDULE = {
  // Zona horaria de la agenda de la abogada (sus horarios). Cada cliente ve la hora de su propio estado.
  timezone: process.env.AGENDA_ZONA || 'America/Hermosillo',
  days: [1, 2, 3, 4, 5], // lunes a viernes
  hours: ['09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00'],
  dailyCap: 6, // [X] consultas al día: definir con la abogada
  daysAhead: 10,
} as const;

export const MODES = ['video', 'llamada', 'whatsapp', 'chat'] as const;
export type Mode = (typeof MODES)[number];
export const MODE_LABEL: Record<Mode, string> = { video: 'Videollamada', llamada: 'Llamada', whatsapp: 'WhatsApp', chat: 'Chat' };

// Cuenta oficial de Instagram (sin @). Se muestra en «¿Somos nosotros?». Vacío = no se muestra.
export const INSTAGRAM = (process.env.INSTAGRAM_USER || '').replace(/^@/, '').trim();

export const DOC_TYPES = ['Identificaciones', 'Actas', 'Comprobantes', 'Demandas y escritos', 'Contratos', 'Otro'] as const;

export const SECURITY = {
  otpTtlMs: 5 * 60_000,
  otpMaxAttempts: 5,
  otpMaxPerHour: 3,
  clientIdleLockMs: 5 * 60_000, // pide PIN tras 5 min sin uso
  lawyerIdleLogoutMs: 5 * 60_000, // la sesión de la abogada se cierra tras 5 min
  sessionMaxMs: 30 * 24 * 3600_000,
  pinMaxAttempts: 5,
  pinLockMs: 15 * 60_000,
  retentionDays: 0, // [PLAZO] de conservación: 0 = sin borrado automático hasta definirlo
} as const;

export function money(cents: number): string {
  return '$' + (cents / 100).toLocaleString('es-MX', { maximumFractionDigits: 0 });
}

// Valores de ejemplo de la guía de publicación: si siguen en el servidor, se ignoran.
const EJEMPLO = /^(Lic\. Nombre Apellido|Lic\. NOMBRE APELLIDO|0+|NUMERO|Dos líneas sobre su experiencia\.?|Su frase, en sus palabras)$/i;
const real = (v: string | undefined) => (v && !EJEMPLO.test(v.trim()) ? v : undefined);

// Datos públicos de la abogada. Se llenan en .env.local; aquí solo hay marcadores.
export const LAWYER = {
  name: real(process.env.LAWYER_NAME) || 'Lic. Martha Irene Jiménez Hernández',
  // Nombre corto para la firma de la portada.
  corto: real(process.env.LAWYER_NAME_SHORT) || real(process.env.LAWYER_NAME) || 'Lic. Martha Jiménez',
  cedula: real(process.env.LAWYER_CEDULA) || '4509004',
  // Foto pública de perfil (en /public, sin metadatos). Vacío = iniciales.
  foto: process.env.LAWYER_FOTO ?? '/abogada.jpg',
  // Retrato amplio donde se ve el logo en el saco.
  retrato: process.env.LAWYER_RETRATO ?? '/abogada-retrato.jpg',
  areas: (process.env.LAWYER_AREAS || 'Penal,Civil,Familiar').split(',').map((s) => s.trim()).filter(Boolean),
  bio: real(process.env.LAWYER_BIO) || 'Abogada con 32 años de experiencia. Atiende asuntos penales, civiles y familiares, y te explica cada paso en palabras claras.',
  // Años de ejercicio (dato de la abogada) y su frase, en sus propias palabras.
  anos: Number(process.env.LAWYER_YEARS || 32),
  frase: real(process.env.LAWYER_QUOTE) ?? 'No lo vas a enfrentar a solas. Donde te falte voz, pongo la mía. Eso es amparar.',
  whatsapp: process.env.LAWYER_WHATSAPP || '',
};
