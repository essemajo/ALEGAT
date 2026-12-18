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
  for (let i = 0; i < SCHEDULE.daysAhead + 7 && days.length < SCHEDULE.daysAhead; i++) {
    const date = mxParts(now + i * 86400_000).date;
    if (!(SCHEDULE.days as readonly number[]).includes(weekdayOf(date))) continue;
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
