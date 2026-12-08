import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { generateLagosCompoundLayout } from '../systems/lagos-compound-layout.js';
import { createLagosCompoundVisual } from '../systems/lagos-compound-visual.js';

test('compound visual creates a Three.js group with rendered meshes', () => {
  const layout = generateLagosCompoundLayout({ seed: 77, type: 'faceMeIFaceYou' });
  const visual = createLagosCompoundVisual(layout, { x: -24, z: -68 });
  assert.ok(visual instanceof THREE.Group);
  assert.equal(visual.name, 'generated-lagos-compound');
  assert.equal(visual.position.x, -24);
  assert.equal(visual.position.z, -68);
  let meshes = 0;
  visual.traverse(node => { if (node.isMesh) meshes++; });
  assert.ok(meshes >= 30, 'compound should contain visible building and utility meshes');
  const namedMeshes = new Set();
  visual.traverse(node => { if (node.isMesh) namedMeshes.add(node.name); });
  assert.ok(namedMeshes.has('broken-shared-toilet-door'));
  assert.ok(namedMeshes.has('shared-toilet-dirty-water'));
  assert.equal(visual.userData.layout, layout);
  assert.equal(visual.userData.buildingAppearances.length, layout.rooms.length);
  assert.ok(new Set(visual.userData.buildingAppearances.map(item => item.facade.paint)).size > 1, 'compound rooms should have varied facade colours');
  assert.ok(visual.userData.buildingAppearances.every(item => item.provenance.appearance === 'procedural-inference'));
  visual.userData.dispose();
});

test('visual adapter rejects incomplete layout data', () => {
  assert.throws(() => createLagosCompoundVisual(null), /valid compound layout/);
});
