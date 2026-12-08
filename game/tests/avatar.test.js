import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_AVATAR, normalizeAvatar, avatarColors } from '../systems/avatar.js';

test('avatar creator accepts safe display names and known palettes', () => {
  assert.deepEqual(normalizeAvatar({ displayName: 'Dare', skin: 'deep', clothing: 'green' }), { displayName: 'Dare', skin: 'deep', clothing: 'green' });
});

test('avatar profile rejects unknown palettes and strips markup from names', () => {
  assert.deepEqual(normalizeAvatar({ displayName: '<script>Bad</script>', skin: 'unknown', clothing: 'pink' }), { displayName: 'scriptBad/script', skin: DEFAULT_AVATAR.skin, clothing: DEFAULT_AVATAR.clothing });
});

test('avatar colors always resolve to numeric palette values', () => {
  const colors = avatarColors({ skin: 'warm', clothing: 'cream' });
  assert.equal(typeof colors.skin, 'number');
  assert.equal(typeof colors.clothing, 'number');
});
