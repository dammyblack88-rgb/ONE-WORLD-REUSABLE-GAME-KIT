import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createSanitationState,
  advanceSanitationDay,
  performSanitationMaintenance,
  getSanitationSummary
} from '../systems/sanitation-system.js';

test('creates bounded sanitation state for a shared Lagos compound', () => {
  const state = createSanitationState({ householdCount: 8 });
  assert.equal(state.version, 1);
  assert.equal(state.householdCount, 8);
  assert.equal(getSanitationSummary(state).toiletStatus, 'usable');
  const neglected = createSanitationState({ toiletCondition: 22, toiletCleanliness: 18 });
  assert.equal(getSanitationSummary(neglected).toiletStatus, 'broken-and-dirty');
  assert.notEqual(getSanitationSummary(neglected).sanitationRisk, 'low');
});

test('low water and heavy toilet use worsen cleanliness', () => {
  const start = createSanitationState({ waterReserve: 12, toiletCleanliness: 55 });
  const next = advanceSanitationDay(start, { toiletUsesPerHousehold: 5 });
  assert.ok(next.waterReserve < start.waterReserve);
  assert.ok(next.toiletCleanliness < start.toiletCleanliness);
  assert.ok(next.lastEvents.includes('Water is critically low'));
});

test('cleaning, water delivery and repair improve the relevant conditions', () => {
  const start = createSanitationState({ waterReserve: 10, toiletCleanliness: 25, toiletCondition: 20 });
  const next = advanceSanitationDay(start, {
    waterDelivery: 80, cleaningEffort: 80, toiletRepair: 80,
    toiletUsesPerHousehold: 1, wastePickup: 40, drainClearing: 30
  });
  assert.ok(next.waterReserve > start.waterReserve);
  assert.ok(next.toiletCleanliness > start.toiletCleanliness);
  assert.ok(next.toiletCondition > start.toiletCondition);
});

test('rain and blocked drains can create standing water; clearing helps', () => {
  const start = createSanitationState({ drainBlockage: 90, standingWater: 0 });
  const wet = advanceSanitationDay(start, { rainMillimetres: 220 });
  assert.ok(wet.standingWater > 0);
  const cleared = performSanitationMaintenance(wet, 'clearDrain', 5000);
  assert.equal(cleared.ok, true);
  assert.ok(cleared.state.drainBlockage < wet.drainBlockage);
  assert.ok(cleared.state.standingWater < wet.standingWater);
});

test('maintenance checks wallet and charges exactly once', () => {
  const start = createSanitationState({ toiletCleanliness: 10 });
  const denied = performSanitationMaintenance(start, 'cleanToilet', 100);
  assert.equal(denied.ok, false);
  assert.equal(denied.walletBalance, 100);
  const paid = performSanitationMaintenance(start, 'cleanToilet', 2000);
  assert.equal(paid.ok, true);
  assert.equal(paid.walletBalance, 800);
  assert.equal(paid.state.toiletCleanliness, 48);
  assert.equal(start.toiletCleanliness, 10);
});

test('unknown actions and malformed state are rejected', () => {
  const state = createSanitationState();
  assert.throws(() => performSanitationMaintenance(state, 'invented', 10000), /Unknown/);
  assert.throws(() => advanceSanitationDay({ version: 9 }), /Invalid/);
});

test('simulation clamps extreme input and advances one day deterministically', () => {
  const state = createSanitationState({ householdCount: 1000 });
  assert.equal(state.householdCount, 100);
  const a = advanceSanitationDay(state, { rainMillimetres: 9999, wastePickup: -4 });
  const b = advanceSanitationDay(state, { rainMillimetres: 300, wastePickup: 0 });
  assert.deepEqual(a, b);
  assert.equal(a.day, 1);
  assert.ok(a.standingWater <= 100);
});
