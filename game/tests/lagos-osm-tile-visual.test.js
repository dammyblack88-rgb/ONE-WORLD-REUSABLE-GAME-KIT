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

test('builds one continuous road ribbon through mapped bends', () => {
  const bentTile = { id: 'bend', buildings: [], roads: [{
    id: 'way/bend', sourceId: 'way/bend', width: 6, surface: 'asphalt',
    points: [{x:0,z:0},{x:10,z:0},{x:10,z:10}]
  }] };
  const group = createLagosOsmTileVisual(bentTile);
  const mesh = group.children.find(node => node.isMesh);
  assert.ok(mesh);
  assert.equal(mesh.geometry.getAttribute('position').count, 6);
  assert.equal(mesh.geometry.index.count, 12);
  assert.equal(mesh.userData.joinedCorners, true);
  group.userData.dispose();
});

test('skips zero-length and invalid road points without crashing', () => {
  const malformedRoad = { id: 'way/noise', buildings: [], roads: [{
    id: 'way/noise', width: 4,
    points: [{x:0,z:0},{x:0,z:0},{x:NaN,z:3},{x:5,z:0}]
  }] };
  const group = createLagosOsmTileVisual(malformedRoad);
  assert.equal(group.children.filter(node => node.isMesh).length, 1);
  group.userData.dispose();
});

test('adds mapped junction patches and separate pavement strips', () => {
  const crossing = { id: 'crossing', buildings: [], roads: [
    { id: 'road/a', sourceId: 'road/a', width: 8, points: [{x:-20,z:0},{x:20,z:0}] },
    { id: 'road/b', sourceId: 'road/b', width: 6, points: [{x:0,z:-20},{x:0,z:20}] }
  ] };
  const group = createLagosOsmTileVisual(crossing);
  const junctions = group.children.filter(node => node.name === 'osm-road-junction');
  const pavements = group.children.filter(node => node.name.startsWith('osm-pavement:'));
  assert.equal(junctions.length, 1);
  assert.equal(junctions[0].userData.generatedFrom, 'mapped-centreline-intersection');
  assert.equal(pavements.length, 4);
  assert.ok(pavements.every(node => node.geometry.getAttribute('position').count === 4));
  group.userData.dispose();
});

test('does not create a junction for grade-separated road crossings', () => {
  const crossing = { id: 'bridge', buildings: [], roads: [
    { id: 'road/a', width: 8, points: [{x:-20,z:0},{x:20,z:0}] },
    { id: 'road/b', width: 6, bridge: 'yes', layer: 1, points: [{x:0,z:-20},{x:0,z:20}] }
  ] };
  const group = createLagosOsmTileVisual(crossing);
  assert.equal(group.children.filter(node => node.name === 'osm-road-junction').length, 0);
  group.userData.dispose();
});
