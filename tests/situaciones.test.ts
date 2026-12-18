import { test } from 'node:test';
import assert from 'node:assert/strict';
import { areaDeTema, situacionesPara } from '../lib/situaciones.ts';

test('situaciones: solo penal, civil y familiar, más «otra cosa»', () => {
  const l = situacionesPara(['Penal', 'Civil', 'Familiar']);
  assert.deepEqual([...new Set(l.map((s) => s.area))], ['Penal', 'Familiar', 'Civil', 'Otro']);
  assert.ok(!l.some((s) => /despid|laboral/i.test(s.frase + s.ejemplo)));
  assert.equal(areaDeTema('Penal: me citaron'), 'Penal');
  assert.equal(areaDeTema('Mi arrendador no me regresa el depósito'), null);
});
