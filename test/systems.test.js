import test from 'node:test';
import assert from 'node:assert/strict';
import { EventBus } from '../src/core/event-bus.js';
import { NeedsSystem } from '../src/systems/needs.js';
import { EconomySystem } from '../src/systems/economy.js';
import { EntityRegistry } from '../src/core/entity-registry.js';

test('event bus emits and unsubscribes', () => {
  const bus = new EventBus(); let count = 0;
  const off = bus.on('tick', n => count += n);
  bus.emit('tick', 2); off(); bus.emit('tick', 3);
  assert.equal(count, 2);
});
test('needs update with simulated time', () => {
  const needs = new NeedsSystem(); needs.addActor('player'); needs.update(60);
  assert.ok(needs.get('player').hunger > 0);
});
test('economy blocks overdraft', () => {
  const economy = new EconomySystem(); economy.createWallet('player', 50);
  assert.equal(economy.transact('player', -70).error, 'insufficient-funds');
  assert.equal(economy.balance('player'), 50);
});
test('entity registry finds tags', () => {
  const registry = new EntityRegistry(); registry.add('npc-1', {}, ['pedestrian']);
  assert.equal(registry.byTag('pedestrian').length, 1);
});
