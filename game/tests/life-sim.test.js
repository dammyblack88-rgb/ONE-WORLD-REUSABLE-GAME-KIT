import test from 'node:test';
import assert from 'node:assert/strict';
import { HOUSE_REQUIREMENTS, canAfford, accrueDailyBills, hasHouseMaterials, consumeHouseMaterials, nextConstructionStage } from '../systems/life-sim.js';

test('new player economy can begin with zero cash', () => {
  assert.equal(canAfford(0, 0), true);
  assert.equal(canAfford(0, 1), false);
  assert.equal(canAfford(-1, 1), false);
});

test('daily rent and grid bills accrue, while owned home and solar remove their charges', () => {
  assert.deepEqual(accrueDailyBills({}), { rentDue: 800, electricityDue: 500 });
  assert.deepEqual(accrueDailyBills({ rentDue: 800, electricityDue: 500, houseBuilt: true, solarInstalled: true }), { rentDue: 800, electricityDue: 500 });
  assert.deepEqual(accrueDailyBills({ rentDue: 0, electricityDue: 0, houseBuilt: true, solarInstalled: true }), { rentDue: 0, electricityDue: 0 });
});

test('construction stages consume the exact required materials', () => {
  let stock = { sand: 10, cement: 10, blocks: 40 };
  for (const stage of Object.values(HOUSE_REQUIREMENTS)) {
    assert.equal(hasHouseMaterials(stock, stage), true);
    stock = consumeHouseMaterials(stock, stage);
  }
  assert.deepEqual(stock, { sand: 0, cement: 0, blocks: 0 });
  assert.equal(nextConstructionStage(0), 1);
  assert.equal(nextConstructionStage(2), 3);
  assert.equal(nextConstructionStage(3), 3);
});

test('construction cannot consume materials that are not available', () => {
  assert.equal(hasHouseMaterials({ sand: 2, cement: 0, blocks: 0 }, HOUSE_REQUIREMENTS.foundation), false);
  assert.throws(() => consumeHouseMaterials({ sand: 2, cement: 0, blocks: 0 }, HOUSE_REQUIREMENTS.foundation), /Insufficient/);
});
