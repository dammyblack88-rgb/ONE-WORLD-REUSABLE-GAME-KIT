import test from 'node:test';
import assert from 'node:assert/strict';
import { GRID_EVENT, createNeighborhoodGridState, applyGridEvent, advanceNeighborhoodGrid, setGeneratorAutoMode } from '../systems/neighborhood-grid.js';

test('NEPA outage triggers compound reactions and delayed automatic generator start', () => {
  let state = createNeighborhoodGridState();
  state = applyGridEvent(state, GRID_EVENT.OUTAGE);
  assert.equal(state.gridAvailable, false);
  assert.equal(state.generatorRunning, false);
  assert.ok(state.reactions.some(line => line.includes('NEPA takes light')));
  state = advanceNeighborhoodGrid(state, 2);
  assert.equal(state.generatorRunning, true);
  assert.ok(state.reactions.some(line => line.includes('starts up')));
});

test('restored public power prompts neighbours to switch generators off after a delay', () => {
  let state = createNeighborhoodGridState({ gridAvailable: false, generatorRunning: true });
  state = applyGridEvent(state, GRID_EVENT.RESTORED);
  assert.equal(state.generatorRunning, true);
  assert.ok(state.reactions.some(line => line.includes('Off your gen')));
  state = advanceNeighborhoodGrid(state, 2);
  assert.equal(state.generatorRunning, false);
  assert.ok(state.reactions.some(line => line.includes('switch off')));
});

test('flicker does not falsely start or stop a generator', () => {
  let state = createNeighborhoodGridState({ generatorRunning: true });
  state = applyGridEvent(state, GRID_EVENT.FLICKER);
  assert.equal(state.generatorRunning, true);
  assert.equal(state.gridAvailable, true);
});

test('manual generator mode does not auto-start after an outage', () => {
  let state = setGeneratorAutoMode(createNeighborhoodGridState(), false);
  state = applyGridEvent(state, GRID_EVENT.OUTAGE);
  state = advanceNeighborhoodGrid(state, 10);
  assert.equal(state.generatorRunning, false);
});

