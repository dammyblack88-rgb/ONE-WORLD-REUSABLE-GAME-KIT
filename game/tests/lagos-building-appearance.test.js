import test from 'node:test';
import assert from 'node:assert/strict';
import { inferLagosBuildingAppearance, createLagosBuildingStyleKey } from '../systems/lagos-building-appearance.js';

test('same mapped building receives stable appearance across rebuilds', () => {
  const input = { sourceId: 'way/12345', tags: { building: 'residential' }, neighbourhood: 'Maryland', seed: 8 };
  assert.deepEqual(inferLagosBuildingAppearance(input), inferLagosBuildingAppearance(input));
  assert.equal(createLagosBuildingStyleKey('way/12345', 8), createLagosBuildingStyleKey('way/12345', 8));
});

test('different buildings do not all receive the same facade and style', () => {
  const results = Array.from({ length: 40 }, (_, i) => inferLagosBuildingAppearance({
    sourceId: `way/${1000+i}`, tags: { building: 'residential' }, neighbourhood: 'Maryland', seed: 19
  }));
  assert.ok(new Set(results.map(x => x.facade.paint)).size >= 4);
  assert.ok(new Set(results.map(x => x.style)).size >= 3);
  assert.ok(new Set(results.map(x => x.roof)).size >= 2);
});

test('mapped heights and floors are preferred and provenance is explicit', () => {
  const a = inferLagosBuildingAppearance({ sourceId: 'way/2', tags: { building: 'apartments', 'building:levels': '4', height: '13.8', 'roof:shape': 'flat' } });
  assert.equal(a.floors, 4);
  assert.equal(a.heightMetres, 13.8);
  assert.equal(a.provenance.height, 'osm-tag');
  assert.equal(a.provenance.roof, 'osm-tag');
});

test('commercial and industrial tags influence classification', () => {
  assert.equal(inferLagosBuildingAppearance({ sourceId: 'way/3', tags: { building: 'warehouse' } }).category, 'industrial');
  assert.equal(inferLagosBuildingAppearance({ sourceId: 'way/4', tags: { shop: 'supermarket' } }).category, 'commercial');
});

test('missing source details are marked as inferred, not surveyed facts', () => {
  const a = inferLagosBuildingAppearance({ sourceId: 'way/5', tags: {} });
  assert.equal(a.provenance.appearance, 'procedural-inference');
  assert.equal(a.provenance.confidence, 'low');
});
