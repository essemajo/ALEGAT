import { test } from 'node:test';
import assert from 'node:assert/strict';

delete process.env.AGENDA_ZONA; // agenda en hora de Sonora
const s = await import('../lib/schedule.ts');

test('horario de la agenda en Sonora y cómo lo ve cada estado', () => {
  // Invierno: Sonora UTC-7, Tijuana UTC-8.
  assert.equal(new Date(s.slotToEpoch('2026-12-21 10:00')).toISOString(), '2026-12-21T17:00:00.000Z');
  assert.equal(s.labelSlot('2026-12-21 10:00'), 'Lun 21 dic · 10:00 (hora de Sonora)');
  assert.equal(s.labelSlot('2026-12-21 10:00', s.zoneForState('Baja California')), 'Lun 21 dic · 09:00 (hora de Tijuana)');
  assert.equal(s.labelSlot('2026-12-21 10:00', s.zoneForState('Baja California Sur')), 'Lun 21 dic · 10:00 (hora de Baja California Sur)');
  // Verano: Tijuana cambia a UTC-7 y queda igual que Sonora.
  assert.equal(s.timeIn('2026-07-20 10:00', s.zoneForState('Baja California')), '10:00');
  assert.equal(s.timeIn('2026-07-20 10:00', s.zoneForState('Sonora')), '10:00');
});
