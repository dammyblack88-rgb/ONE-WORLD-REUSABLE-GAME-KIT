import test from 'node:test';
import assert from 'node:assert/strict';
import { createStoryState, getStoryScene, chooseStoryOption } from '../systems/story-mode.js';

test('the optional opening story starts with meaningful choices', () => {
  const state = createStoryState();
  assert.equal(getStoryScene(state).scene.choices.length, 3);
});

test('story choices follow valid branches and complete an ending', () => {
  let state = createStoryState();
  state = chooseStoryOption(state, 'meet-owner').state;
  state = chooseStoryOption(state, 'take-trial').state;
  assert.equal(state.status, 'completed');
  assert.equal(getStoryScene(state).scene.ending, 'earned');
});

test('invalid choices cannot change story state', () => {
  const state = createStoryState();
  assert.throws(() => chooseStoryOption(state, 'invented-choice'), /not available/);
});
