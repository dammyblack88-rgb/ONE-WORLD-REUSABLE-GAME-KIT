import test from 'node:test';
import assert from 'node:assert/strict';
import { LAGOS_HOUSING_TYPES, TOILET_TYPES, createHousingProfile, useSharedToilet } from '../systems/lagos-housing.js';

test('face-me-I-face-you supports shared outdoor toilet and pit latrine', () => {
  const profile = createHousingProfile('faceMeIFaceYou', 'shared-pit-latrine');
  assert.equal(profile.toiletType, 'shared-pit-latrine');
  assert.ok(profile.sharedFacilities.includes('courtyard'));
  assert.equal(TOILET_TYPES[profile.toiletType].indoor, false);
  assert.equal(TOILET_TYPES[profile.toiletType].flush, false);
});

test('housing catalogue includes multiple Lagos compound and private home patterns', () => {
  assert.ok(LAGOS_HOUSING_TYPES.faceMeIFaceYou);
  assert.ok(LAGOS_HOUSING_TYPES.tenement);
  assert.ok(LAGOS_HOUSING_TYPES.bungalow);
  assert.throws(() => createHousingProfile('unknown'), /Unknown/);
});

test('shared toilet queue and cleanliness remain bounded', () => {
  const profile = createHousingProfile('faceMeIFaceYou');
  const updated = useSharedToilet(profile, { queueLength: 3, cleanlinessChange: -100 });
  assert.equal(updated.queueLength, 3);
  assert.equal(updated.toiletCleanliness, 0);
});

