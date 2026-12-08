import test from 'node:test';
import assert from 'node:assert/strict';
import { createMissionDirector, tickMissionDirector, dismissOpportunity, acceptOpportunity } from '../systems/mission-director.js';

test('the world does not dump opportunities immediately', () => {
  let state = createMissionDirector({ firstDropSeconds: 60 });
  let result = tickMissionDirector(state, 59);
  assert.equal(result.dropped, null);
  result = tickMissionDirector(result.state, 1);
  assert.equal(result.dropped.id, 'delivery-rumour');
});

test('one lead stays active until accepted or dismissed', () => {
  let state = createMissionDirector({ firstDropSeconds: 1, repeatEverySeconds: 10 });
  state = tickMissionDirector(state, 1).state;
  assert.equal(tickMissionDirector(state, 100).dropped, null);
  const accepted = acceptOpportunity(state);
  assert.equal(accepted.job, 'delivery');
  assert.equal(accepted.state.current, null);
});

test('opportunities arrive later in a paced cycle', () => {
  let state = createMissionDirector({ firstDropSeconds: 2, repeatEverySeconds: 5 });
  state = tickMissionDirector(state, 2).state;
  state = dismissOpportunity(state);
  state = tickMissionDirector(state, 4).state;
  assert.equal(state.current, null);
  const next = tickMissionDirector(state, 1);
  assert.equal(next.dropped.id, 'market-call');
  assert.deepEqual(next.state.history, ['delivery-rumour']);
});
