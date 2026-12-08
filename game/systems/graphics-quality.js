/**
 * ONE WORLD graphics tiers.
 * Profiles are deliberately conservative for Intel HD 530 and mobile hardware.
 * Scene-level LOD/asset density consumers can read the same immutable profile.
 */
export const GRAPHICS_QUALITY = Object.freeze({
  low: Object.freeze({
    id: 'low', pixelRatioCap: 1, targetFps: 30, shadows: false,
    buildingDetail: 'simple', propDensity: 0.35, vegetationDensity: 0.25,
    textureScale: 0.5, maxActiveTiles: 4, fogDistance: 450
  }),
  balanced: Object.freeze({
    id: 'balanced', pixelRatioCap: 1.25, targetFps: 30, shadows: false,
    buildingDetail: 'standard', propDensity: 0.6, vegetationDensity: 0.5,
    textureScale: 0.75, maxActiveTiles: 6, fogDistance: 650
  }),
  high: Object.freeze({
    id: 'high', pixelRatioCap: 1.5, targetFps: 60, shadows: true,
    buildingDetail: 'detailed', propDensity: 0.85, vegetationDensity: 0.8,
    textureScale: 1, maxActiveTiles: 9, fogDistance: 950
  }),
  ultra: Object.freeze({
    id: 'ultra', pixelRatioCap: 2, targetFps: 60, shadows: true,
    buildingDetail: 'full', propDensity: 1, vegetationDensity: 1,
    textureScale: 1, maxActiveTiles: 12, fogDistance: 1400
  })
});

export function getGraphicsQuality(tier = 'balanced') {
  return GRAPHICS_QUALITY[tier] || GRAPHICS_QUALITY.low;
}

/**
 * Apply the renderer-safe subset of a quality profile.
 * Antialiasing is a WebGLRenderer construction-time option and is intentionally
 * not changed here. Call after renderer creation and before the first frame.
 */
export function applyGraphicsQuality(renderer, tier = 'balanced', devicePixelRatio = 1) {
  if (!renderer || typeof renderer.setPixelRatio !== 'function' || !renderer.shadowMap) {
    throw new TypeError('A configured Three.js WebGLRenderer is required');
  }
  const profile = getGraphicsQuality(tier);
  const ratio = Number.isFinite(devicePixelRatio) && devicePixelRatio > 0 ? devicePixelRatio : 1;
  renderer.setPixelRatio(Math.min(ratio, profile.pixelRatioCap));
  renderer.shadowMap.enabled = profile.shadows;
  return profile;
}
