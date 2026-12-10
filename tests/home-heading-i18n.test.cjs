'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'server-v2.cjs'), 'utf8');
const start = source.indexOf('const I18N={');
const end = source.indexOf('\\n};', start);
assert.notEqual(start, -1, 'I18N dictionary must exist');
assert.notEqual(end, -1, 'I18N dictionary must be closed');
const dictionary = source.slice(start, end);

test('AHABONA home heading has Kinyarwanda and English translations', () => {
  assert.match(dictionary, /"home\\.heading":"Shaka abantu bafite ubumenyi na serivisi mu Rwanda"/);
  assert.match(dictionary, /"home\\.heading":"Find skilled people and services in Rwanda"/);
});
