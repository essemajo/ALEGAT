import { SCHEDULE } from './config.ts';

// Los horarios se guardan como «AAAA-MM-DD HH:MM» en la zona de la agenda (SCHEDULE.timezone).
// Tijuana cambia de horario en verano y Sonora no: por eso se calcula con la zona real, no con un desfase fijo.
export const AGENDA_TZ = SCHEDULE.timezone;

const STATE_TZ: Record<string, string> = {
  'Baja California': 'America/Tijuana',
  'Baja California Sur': 'America/Mazatlan',
  'Sonora': 'America/Hermosillo',
  'Sinaloa': 'America/Mazatlan',
  'Nayarit': 'America/Mazatlan',
  'Chihuahua': 'America/Chihuahua',
  'Quintana Roo': 'America/Cancun',
};
export function zoneForState(state: string | null | undefined): string {
  return (state && STATE_TZ[state]) || 'America/Mexico_City';
}
const ZONE_NAME: Record<string, string> = {
  'America/Hermosillo': 'hora de Sonora',
  'America/Tijuana': 'hora de Tijuana',
  'America/Mazatlan': 'hora de Baja California Sur',
  'America/Mexico_City': 'hora del centro',
  'America/Chihuahua': 'hora de Chihuahua',
  'America/Cancun': 'hora de Quintana Roo',
};
export function zoneName(tz: string): string {
  return ZONE_NAME[tz] ?? tz;
}

export function partsIn(epoch: number, tz: string) {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  const p = Object.fromEntries(f.formatToParts(new Date(epoch)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour === '24' ? '00' : p.hour}:${p.minute}` };
}
export function mxParts(epoch: number) {
  return partsIn(epoch, AGENDA_TZ);
}
// Hora local de una zona → instante. Se ajusta dos veces para cubrir el cambio de horario.
export function zonedToEpoch(date: string, time: string, tz: string): number {
  const want = Date.parse(`${date}T${time}:00Z`);
  let t = want;
  for (let i = 0; i < 2; i++) {
    const p = partsIn(t, tz);
    t += want - Date.parse(`${p.date}T${p.time}:00Z`);
  }
  return t;
}
export function slotToEpoch(slot: string): number {
  const [date, time] = slot.split(' ');
  return zonedToEpoch(date, time, AGENDA_TZ);
}
const DAY = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MON = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
export function weekdayOf(date: string): number {
  return new Date(date + 'T12:00:00Z').getUTCDay();
}
// Días de descanso obligatorio (Ley Federal del Trabajo, art. 74) y los que la abogada agregue en
// AGENDA_DIAS_LIBRES: «2026-12-24,2026-12-31» o rangos «2027-04-01..2027-04-05» para vacaciones.
function nthMonday(year: number, month: number, n: number): string {
  const first = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const day = 1 + ((8 - first) % 7) + (n - 1) * 7;
  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
export function officialHolidays(year: number): string[] {
  const f = (m: number, d: number) => `${year}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const list = [f(1, 1), nthMonday(year, 2, 1), nthMonday(year, 3, 3), f(5, 1), f(9, 16), nthMonday(year, 11, 3), f(12, 25)];
  if ((year - 2024) % 6 === 0) list.push(f(10, 1)); // transmisión del Poder Ejecutivo Federal
  return list;
}
export function extraDaysOff(raw = process.env.AGENDA_DIAS_LIBRES ?? ''): Set<string> {
  const out = new Set<string>();
  for (const part of raw.split(',').map((x) => x.trim()).filter(Boolean)) {
    const [a, b] = part.split('..').map((x) => x.trim());
    if (!/^\d{4}-\d{2}-\d{2}$/.test(a) || (b && !/^\d{4}-\d{2}-\d{2}$/.test(b))) continue;
    if (!b) { out.add(a); continue; }
    for (let t = Date.parse(a + 'T12:00:00Z'), end = Date.parse(b + 'T12:00:00Z'), n = 0; t <= end && n < 120; t += 86400_000, n++) out.add(new Date(t).toISOString().slice(0, 10));
  }
  return out;
}
export function isDayOff(date: string, extra = extraDaysOff()): boolean {
  return extra.has(date) || officialHolidays(Number(date.slice(0, 4))).includes(date);
}

export function labelDay(date: string, today?: string): string {
  if (today && date === today) return 'Hoy';
  const d = new Date(date + 'T12:00:00Z');
  return `${DAY[d.getUTCDay()]} ${d.getUTCDate()}`;
}
// Etiqueta de un horario en la zona indicada, siempre con el nombre de la zona para que no haya dudas.
export function labelSlot(slot: string, tz: string = AGENDA_TZ): string {
  const { date, time } = partsIn(slotToEpoch(slot), tz);
  const d = new Date(date + 'T12:00:00Z');
  return `${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]} · ${time} (${zoneName(tz)})`;
}
export function timeIn(slot: string, tz: string): string {
  return partsIn(slotToEpoch(slot), tz).time;
}

export interface Day { date: string; label: string; slots: { slot: string; time: string; free: boolean }[] }

// Horarios libres de los próximos días, respetando el cupo diario.
export function buildDays(taken: Set<string>, now = Date.now()): Day[] {
  const today = mxParts(now).date;
  const days: Day[] = [];
  const extra = extraDaysOff();
  for (let i = 0; i < SCHEDULE.daysAhead + 21 && days.length < SCHEDULE.daysAhead; i++) {
    const date = mxParts(now + i * 86400_000).date;
    if (!(SCHEDULE.days as readonly number[]).includes(weekdayOf(date))) continue;
    if (isDayOff(date, extra)) continue;
    const bookedToday = [...taken].filter((s) => s.startsWith(date)).length;
    const full = bookedToday >= SCHEDULE.dailyCap;
    const slots = SCHEDULE.hours.map((time) => {
      const slot = `${date} ${time}`;
      const free = !full && !taken.has(slot) && slotToEpoch(slot) > now + 30 * 60_000;
      return { slot, time, free };
    });
    days.push({ date, label: labelDay(date, today), slots });
  }
  return days;
}

export function isBookable(slot: string, taken: Set<string>, now = Date.now()): boolean {
  if (!/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(slot)) return false;
  return buildDays(taken, now).some((d) => d.slots.some((s) => s.slot === slot && s.free));
}
