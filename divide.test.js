const test = require('node:test');
const assert = require('node:assert/strict');

const { divide } = require('./divide');

test('divides 10 by 2', () => {
  assert.equal(divide(10, 2), 5);
});

test('divides 9 by 3', () => {
  assert.equal(divide(9, 3), 3);
});
