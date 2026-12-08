import test from 'node:test';
import assert from 'node:assert/strict';
import { createGuestBackup, encodeGuestBackup, decodeGuestBackup } from '../systems/guest-backup.js';
import { createStoryState, chooseStoryOption } from '../systems/story-mode.js';

const save = { version: 1, player: { x: 1, z: 2 }, bus: { x: 3, z: 4 }, cash: 500 };
const story = (() => { let state = createStoryState(); state = chooseStoryOption(state, 'meet-owner').state; state = chooseStoryOption(state, 'take-trial').state; return state; })();

test('guest backup round-trips sandbox and separate story progress', () => {
  const encoded = encodeGuestBackup({ save, story, createdAt: '2026-12-08T00:00:00.000Z' });
  const decoded = decodeGuestBackup(encoded);
  assert.deepEqual(decoded.save, save);
  assert.deepEqual(decoded.story, story);
  assert.equal(decoded.app, 'ONE_WORLD_GUEST_BACKUP');
});

test('guest backup rejects unknown formats and invalid saves', () => {
  assert.throws(() => decodeGuestBackup('{"app":"OTHER","version":1}'));
  assert.throws(() => createGuestBackup({ save: { version: 1, player: {}, bus: {} } }));
  assert.throws(() => decodeGuestBackup('{bad json'));
});

test('guest backup rejects oversized input', () => {
  assert.throws(() => decodeGuestBackup(' '.repeat(160001)));
});

test('guest backup rejects story state whose choices do not match the chapter', () => {
  const tampered = { ...story, sceneId: 'ending-earned', status: 'completed', choices: [{ sceneId: 'start', choiceId: 'made-up' }] };
  assert.throws(() => createGuestBackup({ save, story: tampered }), /story save/i);
});
