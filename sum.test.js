const test = require('node:test');
const assert = require('node:assert/strict');

const { sum } = require('./sum');

test('adds two positive numbers', () => {
  assert.equal(sum(2, 3), 5);
});

test('adds negative and positive numbers', () => {
  assert.equal(sum(-2, 2), 0);
});
