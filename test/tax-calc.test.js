import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calcImportTax } from '../js/tax-calc.js';

test('CIF example: 10,000 USD, rate 25,000, NK 10%, VAT 10%', () => {
  const r = calcImportTax({ invoiceValue: 10000, incoterm: 'CIF', exchangeRate: 25000, importRate: 10, vatRate: 10 });
  assert.equal(r.customsValue, 250_000_000);
  assert.equal(r.importDuty, 25_000_000);
  assert.equal(r.vat, 27_500_000);
  assert.equal(r.total, 52_500_000);
});

test('FOB adds freight and insurance; CIF ignores them', () => {
  const base = { invoiceValue: 1000, exchangeRate: 25000, freight: 200, insurance: 10 };
  assert.equal(calcImportTax({ ...base, incoterm: 'FOB' }).customsForeign, 1210);
  assert.equal(calcImportTax({ ...base, incoterm: 'CFR' }).customsForeign, 1010);
  assert.equal(calcImportTax({ ...base, incoterm: 'CIF' }).customsForeign, 1000);
});

test('DAP deducts costs after arrival; EXW adds pre-carriage', () => {
  assert.equal(calcImportTax({ invoiceValue: 1000, incoterm: 'DAP', exchangeRate: 1, afterArrival: 50 }).customsForeign, 950);
  assert.equal(calcImportTax({ invoiceValue: 1000, incoterm: 'EXW', exchangeRate: 1, preCarriage: 30, freight: 100 }).customsForeign, 1130);
});

test('excise and env tax enter VAT base', () => {
  const r = calcImportTax({ invoiceValue: 100, incoterm: 'CIF', exchangeRate: 1000, importRate: 10, exciseRate: 20, envTax: 5000, vatRate: 10 });
  assert.equal(r.customsValue, 100000);
  assert.equal(r.importDuty, 10000);
  assert.equal(r.excise, 22000);
  assert.equal(r.vatBase, 137000);
  assert.equal(r.vat, 13700);
});

test('invalid inputs are treated as zero, unknown incoterm falls back to CIF', () => {
  const r = calcImportTax({ invoiceValue: 'abc', incoterm: 'XYZ', exchangeRate: -5 });
  assert.equal(r.incoterm, 'CIF');
  assert.equal(r.total, 0);
});
