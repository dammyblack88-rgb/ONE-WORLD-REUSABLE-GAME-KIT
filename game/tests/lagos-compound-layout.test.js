import test from 'node:test';
import assert from 'node:assert/strict';
import { generateLagosCompoundLayout, validateLagosCompoundLayout } from '../systems/lagos-compound-layout.js';

test('face-me-I-face-you layout creates room rows and shared compound facilities', () => {
  const layout = generateLagosCompoundLayout({ type: 'faceMeIFaceYou', seed: 42 });
  assert.equal(layout.rooms.length, 8);
  assert.ok(layout.buildings.some(item => item.kind === 'single-storey-room-block'));
  assert.ok(layout.facilities.some(item => item.kind === 'open-courtyard'));
  assert.ok(layout.facilities.some(item => item.kind === 'toilet-block'));
  assert.ok(layout.infrastructure.some(item => item.kind === 'open-drain-segment'));
  assert.ok(validateLagosCompoundLayout(layout));
});

test('same seed and inputs produce identical layouts', () => {
  const a = generateLagosCompoundLayout({ type: 'tenement', seed: 123, householdCount: 10 });
  const b = generateLagosCompoundLayout({ type: 'tenement', seed: 123, householdCount: 10 });
  assert.deepEqual(a, b);
});

test('bungalow and room-and-parlour layouts have bounded home counts', () => {
  const bungalow = generateLagosCompoundLayout({ type: 'bungalow', householdCount: 99, width: 100 });
  assert.equal(bungalow.householdCount, 24);
  assert.equal(bungalow.rooms.length, 24);
  const compact = generateLagosCompoundLayout({ type: 'roomAndParlour', householdCount: 0 });
  assert.equal(compact.householdCount, 1);
  assert.ok(compact.facilities.some(item => item.kind === 'private-toilet-zone'));
  assert.ok(validateLagosCompoundLayout(bungalow));
});

test('invalid housing types and malformed layouts are rejected', () => {
  assert.throws(() => generateLagosCompoundLayout({ type: 'unknown' }), /Unknown/);
  assert.equal(validateLagosCompoundLayout({ version: 1 }), false);
  const layout = generateLagosCompoundLayout();
  layout.rooms[0].x = Number.NaN;
  assert.equal(validateLagosCompoundLayout(layout), false);
});

test('dimensions are clamped to a safe compact site range', () => {
  const layout = generateLagosCompoundLayout({ width: 2, depth: 200 });
  assert.equal(layout.bounds.width, 18);
  assert.equal(layout.bounds.depth, 80);
  assert.ok(validateLagosCompoundLayout(layout));
});
