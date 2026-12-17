import { SCHEDULE } from './config.ts';

// México no tiene horario de verano desde 2022: Ciudad de México es UTC-6 todo el año.
const OFFSET = '-06:00';

export function slotToEpoch(slot: string): number {
  return Date.parse(slot.replace(' ', 'T') + ':00' + OFFSET);
}
export function mxParts(epoch: number) {
  const f = new Intl.DateTimeFormat('en-CA', { timeZone: SCHEDULE.timezone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'short' });
  const p = Object.fromEntries(f.formatToParts(new Date(epoch)).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour === '24' ? '00' : p.hour}:${p.minute}` };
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
export function labelSlot(slot: string): string {
  const [date, time] = slot.split(' ');
  const d = new Date(date + 'T12:00:00Z');
  return `${DAY[d.getUTCDay()]} ${d.getUTCDate()} ${MON[d.getUTCMonth()]} · ${time}`;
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
