import test from 'node:test';
import assert from 'node:assert/strict';
import { createPowerState, installPowerAsset, refuelGenerator, tickPowerSystem, getPowerSummary } from '../systems/power-system.js';

test('power state starts safely with no installed assets', () => {
  const state = createPowerState();
  assert.deepEqual(state.assets, { solar: false, generator: false, battery: false });
  assert.equal(state.batteryKwh, 0);
  assert.equal(getPowerSummary(state).batteryPercent, 0);
});

test('assets install once and do not silently grant fuel or charge', () => {
  let state = createPowerState();
  const solar = installPowerAsset(state, 'solar');
  assert.equal(solar.installed, true);
  assert.equal(solar.cost, 25000);
  state = solar.state;
  assert.equal(installPowerAsset(state, 'solar').installed, false);
  state = installPowerAsset(state, 'battery').state;
  assert.equal(state.batteryKwh, 0);
  assert.throws(() => installPowerAsset(state, 'missile'), /Unknown/);
});

test('solar generation charges a battery and can cover a small daytime load', () => {
  let state = createPowerState();
  state = installPowerAsset(state, 'solar').state;
  state = installPowerAsset(state, 'battery').state;
  const result = tickPowerSystem(state, { minutes: 60, gridAvailable: false, solarSunlight: 1, loadKw: 0.35 });
  assert.equal(result.powered, true);
  assert.ok(result.solarGeneratedKwh > 1);
  assert.ok(result.state.batteryKwh > 0);
  assert.equal(result.state.outageMinutes, 60);
});

test('battery bridges a short grid outage but cannot create unlimited energy', () => {
  let state = createPowerState({ assets: { battery: true }, batteryKwh: 2 });
  let result = tickPowerSystem(state, { minutes: 60, gridAvailable: false, loadKw: 0.5 });
  assert.equal(result.powered, true);
  assert.equal(result.state.batteryKwh, 1.5);
  result = tickPowerSystem(result.state, { minutes: 240, gridAvailable: false, loadKw: 1 });
  assert.equal(result.powered, false);
  assert.equal(result.unservedKwh, 2.5);
  assert.equal(result.state.batteryKwh, 0);
});

test('generator consumes fuel and requires explicit refuelling', () => {
  let state = createPowerState();
  state = installPowerAsset(state, 'generator').state;
  assert.equal(tickPowerSystem(state, { minutes: 30, gridAvailable: false }).powered, false);
  state = refuelGenerator(state, 2).state;
  const result = tickPowerSystem(state, { minutes: 60, gridAvailable: false, loadKw: 1 });
  assert.equal(result.powered, true);
  assert.equal(result.state.generatorFuelLitres, 1.3);
  assert.equal(result.generatorGeneratedKwh, 2.5);
});

test('invalid time and negative inputs cannot create energy or negative battery charge', () => {
  const state = createPowerState({ assets: { battery: true }, batteryKwh: 99 });
  const result = tickPowerSystem(state, { minutes: -30, gridAvailable: false, solarSunlight: 5, loadKw: -3 });
  assert.equal(result.suppliedKwh, 0);
  assert.equal(result.state.batteryKwh, 3);
  assert.equal(result.state.outageMinutes, 0);
});
