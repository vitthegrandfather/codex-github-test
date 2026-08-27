const test = require('node:test');
const assert = require('node:assert/strict');

const { multiply } = require('./multiply');

test('multiplies two positive numbers', () => {
  assert.equal(multiply(2, 3), 6);
});

test('multiplies a negative and positive number', () => {
  assert.equal(multiply(-2, 3), -6);
});
