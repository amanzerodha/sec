import test from 'node:test';
import assert from 'node:assert/strict';
import { buildAuthHeaders, buildApiUrl, buildOrderPayload, validateOrder } from './trading.js';

test('buildAuthHeaders adds a bearer token', () => {
  const headers = buildAuthHeaders('abc123');
  assert.equal(headers.Authorization, 'Bearer abc123');
  assert.equal(headers.Accept, 'application/json');
});

test('buildApiUrl joins base URL and endpoint without duplicate slash', () => {
  assert.equal(buildApiUrl('https://api.example.com/', '/quote'), 'https://api.example.com/quote');
  assert.equal(buildApiUrl('https://api.example.com', 'quote'), 'https://api.example.com/quote');
});

test('buildOrderPayload normalizes order details', () => {
  const payload = buildOrderPayload({ symbol: 'reliance', side: 'buy', quantity: '10', price: '2500', orderType: 'market' });
  assert.deepEqual(payload, {
    symbol: 'RELIANCE',
    side: 'BUY',
    quantity: 10,
    price: 2500,
    orderType: 'MARKET'
  });
});

test('validateOrder rejects empty or invalid trade details', () => {
  const errors = validateOrder({ symbol: '', quantity: 0, price: 0, side: '', orderType: '' });
  assert.ok(errors.includes('Symbol is required.'));
  assert.ok(errors.includes('Quantity must be a positive number.'));
  assert.ok(errors.includes('Price must be a positive number.'));
  assert.ok(errors.includes('Side is required.'));
  assert.ok(errors.includes('Order type is required.'));
});
