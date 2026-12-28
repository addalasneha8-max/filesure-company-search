import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Papa from 'papaparse';
import { createSearch } from '../src/lib/search.js';

const list = Papa.parse(readFileSync('public/companies.csv', 'utf8'), { header: true, skipEmptyLines: true }).data;
const search = createSearch(list);
const target = 'U91543WB1991PTC100411';
const found = (q) => search(q).slice(0, 10).some((h) => h.company.company_number === target);

test('keeps all records', () => assert.equal(list.length, 600));
for (const q of ['Quillon Agro', 'Quilon Agro', 'quill agr pvt ltd', 'Everline Foods', 'Evreline Foods', target, '100411', 'U91543WB1991PTC100412'])
  test(`finds "${q}"`, () => assert.ok(found(q)));
test('gibberish and legal words give nothing', () => {
  assert.equal(search('zzqxv').length, 0);
  assert.equal(search('private limited').length, 0);
});
