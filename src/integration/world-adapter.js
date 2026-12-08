import { EventBus } from '../core/event-bus.js';
import { EntityRegistry } from '../core/entity-registry.js';
import { NeedsSystem } from '../systems/needs.js';
import { EconomySystem } from '../systems/economy.js';
import { TrafficSystem } from '../systems/traffic.js';
export function createOneWorldKit(options = {}) {
  const events = options.events ?? new EventBus();
  return {
    events, entities: new EntityRegistry(),
    needs: new NeedsSystem({ events, rates: options.needsRates }),
    economy: new EconomySystem({ events, startingBalance: options.startingBalance ?? 0 }),
    traffic: new TrafficSystem({ events }),
    update(deltaSeconds) { this.needs.update(deltaSeconds); options.onUpdate?.(deltaSeconds, this); }
  };
}