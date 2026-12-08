import test from 'node:test';
import assert from 'node:assert/strict';
import { createStoryReplay, encodeStoryReplay, decodeStoryReplay, replayStoryChoices, validateStoryReplay } from '../systems/story-replay.js';

test('story replay serializes only approved story choice IDs', () => {
  const replay = createStoryReplay({ chapterId: 'lagos-first-call', choices: [{ sceneId: 'start', choiceId: 'meet-owner' }], ending: 'earned' });
  const decoded = decodeStoryReplay(encodeStoryReplay(replay));
  assert.equal(decoded.choices[0].choiceId, 'meet-owner');
  assert.equal('playerName' in decoded, false);
});

test('replay rejects invalid IDs and oversized data', () => {
  assert.throws(() => createStoryReplay({ chapterId: '../private' }), /Invalid/);
  assert.throws(() => decodeStoryReplay('x'.repeat(24001)), /too large/);
});

test('replay feeds choices to a deterministic consumer', () => {
  const seen = [];
  replayStoryChoices({ chapterId: 'lagos-first-call', choices: [{ sceneId: 'start', choiceId: 'meet-owner' }], ending: 'earned' }, (scene, choice) => seen.push([scene, choice]));
  assert.deepEqual(seen, [['start', 'meet-owner']]);
});

test('shared story replay must follow real chapter choices and match its ending', () => {
  const replay = createStoryReplay({
    chapterId: 'lagos-first-call',
    choices: [
      { sceneId: 'start', choiceId: 'meet-owner' },
      { sceneId: 'market', choiceId: 'take-trial' }
    ],
    ending: 'earned'
  });
  assert.equal(validateStoryReplay(replay).ending, 'earned');
  assert.throws(() => validateStoryReplay({
    ...replay,
    choices: [{ sceneId: 'start', choiceId: 'invented-choice' }]
  }));
  assert.throws(() => validateStoryReplay({ ...replay, ending: 'declined' }));
});
