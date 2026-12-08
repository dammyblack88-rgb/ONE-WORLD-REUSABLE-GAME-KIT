import test from 'node:test';
import assert from 'node:assert/strict';
import { GRAPHICS_QUALITY, getGraphicsQuality, applyGraphicsQuality } from '../systems/graphics-quality.js';

test('provides ordered quality tiers with conservative low-end defaults', () => {
  assert.deepEqual(Object.keys(GRAPHICS_QUALITY), ['low', 'balanced', 'high', 'ultra']);
  assert.equal(GRAPHICS_QUALITY.low.pixelRatioCap, 1);
  assert.equal(GRAPHICS_QUALITY.low.shadows, false);
  assert.equal(GRAPHICS_QUALITY.balanced.pixelRatioCap, 1.25);
  assert.equal(GRAPHICS_QUALITY.balanced.targetFps, 30);
  assert.ok(GRAPHICS_QUALITY.high.pixelRatioCap > GRAPHICS_QUALITY.balanced.pixelRatioCap);
  assert.equal(GRAPHICS_QUALITY.ultra.propDensity, 1);
});

test('unknown tier safely falls back to low', () => {
  assert.equal(getGraphicsQuality('not-a-tier'), GRAPHICS_QUALITY.low);
});

test('applies capped pixel ratio and shadow toggle to renderer', () => {
  const renderer = { ratio: null, shadowMap: { enabled: null }, setPixelRatio(value) { this.ratio = value; } };
  const profile = applyGraphicsQuality(renderer, 'balanced', 2);
  assert.equal(renderer.ratio, 1.25);
  assert.equal(renderer.shadowMap.enabled, false);
  assert.equal(profile, GRAPHICS_QUALITY.balanced);
});

test('handles invalid device pixel ratio and rejects incomplete renderers', () => {
  const renderer = { ratio: null, shadowMap: { enabled: null }, setPixelRatio(value) { this.ratio = value; } };
  applyGraphicsQuality(renderer, 'high', NaN);
  assert.equal(renderer.ratio, 1);
  assert.equal(renderer.shadowMap.enabled, true);
  assert.throws(() => applyGraphicsQuality({}, 'low'), /WebGLRenderer/);
});
