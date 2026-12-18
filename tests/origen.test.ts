import { test } from 'node:test';
import assert from 'node:assert/strict';
import { originAllowed } from '../lib/origin.ts';

test('origen: acepta la propia página detrás de un proxy y rechaza otros sitios', () => {
  // Railway: el servidor ve http y un host interno; el navegador manda el dominio público con https.
  assert.equal(originAllowed('https://alegat-production.up.railway.app', ['alegat-production.up.railway.app', '0.0.0.0:8080'], ''), true);
  assert.equal(originAllowed('https://amparaapp.mx', ['10.0.0.5:8080'], 'https://amparaapp.mx'), true);
  assert.equal(originAllowed('https://sitio-malo.com', ['alegat-production.up.railway.app'], ''), false);
  assert.equal(originAllowed(null, ['alegat-production.up.railway.app'], ''), false);
  assert.equal(originAllowed('no es url', ['x'], ''), false);
});
