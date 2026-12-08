import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';
import { createLagosOsmTileVisual } from '../systems/lagos-osm-tile-visual.js';

const tile = {
  id: '0_0',
  buildings: [{
    id: 'way/100', source: { provider: 'OpenStreetMap', elementId: 'way/100' },
    footprint: [[{x:0,z:0},{x:12,z:0},{x:12,z:9},{x:0,z:9}]],
    appearance: { heightMetres: 6.1, facade: { paint: '#d9c5a1' }, roofMaterial: 'concrete' }
  }],
  roads: [{
    id: 'way/200#0', sourceId: 'way/200', name: 'Test Street', highway: 'residential',
    width: 5, widthProvenance: 'road-class-estimate', points: [{x:-10,z:4},{x:20,z:4}]
  }]
};

test('renders mapped OSM building extrusions and road ribbons', () => {
  const group = createLagosOsmTileVisual(tile);
  assert.ok(group instanceof THREE.Group);
  const meshes = [];
  group.traverse(node => { if (node.isMesh) meshes.push(node); });
  assert.equal(meshes.length, 2);
  const building = meshes.find(mesh => mesh.name === 'osm-building:way/100');
  const road = meshes.find(mesh => mesh.name === 'osm-road:way/200#0');
  assert.ok(building.geometry.getAttribute('position').count > 0);
  assert.equal(building.userData.sourceId, 'way/100');
  assert.equal(road.geometry.getAttribute('position').count, 4);
  assert.equal(road.userData.width, 5);
  group.userData.dispose();
});

test('can render only buildings or only roads', () => {
  const buildingsOnly = createLagosOsmTileVisual(tile, { includeRoads: false });
  const roadsOnly = createLagosOsmTileVisual(tile, { includeBuildings: false });
  let a = 0, b = 0;
  buildingsOnly.traverse(node => { if (node.isMesh) a++; });
  roadsOnly.traverse(node => { if (node.isMesh) b++; });
  assert.equal(a, 1);
  assert.equal(b, 1);
  buildingsOnly.userData.dispose();
  roadsOnly.userData.dispose();
});

test('rejects malformed tile input', () => {
  assert.throws(() => createLagosOsmTileVisual(null), /valid OSM tile/);
});
