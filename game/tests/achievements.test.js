import test from 'node:test';
import assert from 'node:assert/strict';
import { createAchievementState, recordAchievementEvent, getAchievementProgress } from '../systems/achievements.js';

test('achievements unlock once when their event target is reached', () => {
  let state = createAchievementState();
  let result = recordAchievementEvent(state, 'job.paid');
  assert.equal(result.unlocked[0].id, 'first-pay');
  state = result.state;
  assert.equal(recordAchievementEvent(state, 'job.paid').unlocked.length, 0);
});

test('multi-count achievements track progress without early unlock', () => {
  let state = createAchievementState();
  state = recordAchievementEvent(state, 'community.helped', 4).state;
  assert.equal(getAchievementProgress(state).find(item => item.id === 'good-neighbour').complete, false);
  state = recordAchievementEvent(state, 'community.helped', 1).state;
  assert.equal(getAchievementProgress(state).find(item => item.id === 'good-neighbour').complete, true);
});

test('invalid achievement events are ignored', () => {
  const state = createAchievementState();
  assert.equal(recordAchievementEvent(state, '', 1).state, state);
});
