import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcChargeable } from '../js/freight-calc.js';

test('air: volume weight wins for light bulky cargo', () => {
  const r = calcChargeable({ mode: 'air', lengthCm: 100, widthCm: 60, heightCm: 50, pieces: 2, grossKg: 80 });
  assert.equal(r.volumeKg, 100); // 100×60×50×2 = 600000 cm3 / 6000
  assert.equal(r.chargeable, 100);
});

test('express uses /5000; gross wins for dense cargo', () => {
  const r = calcChargeable({ mode: 'express', lengthCm: 50, widthCm: 50, heightCm: 20, pieces: 1, grossKg: 30 });
  assert.equal(r.volumeKg, 10);
  assert.equal(r.chargeable, 30);
});

test('sea W/M: larger of CBM and tonnes', () => {
  const r = calcChargeable({ mode: 'sea', lengthCm: 120, widthCm: 100, heightCm: 100, pieces: 3, grossKg: 2500 });
  assert.equal(r.cbm, 3.6);
  assert.equal(r.tonnes, 2.5);
  assert.equal(r.chargeable, 3.6);
});
