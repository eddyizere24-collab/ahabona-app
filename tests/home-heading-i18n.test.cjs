'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'server-v2.cjs'), 'utf8');

test('AHABONA home heading has Kinyarwanda and English translations', () => {
  assert.match(source, /"home\\.heading":"Shaka abantu bafite ubumenyi na serivisi mu Rwanda"/);
  assert.match(source, /"home\\.heading":"Find skilled people and services in Rwanda"/);
});
