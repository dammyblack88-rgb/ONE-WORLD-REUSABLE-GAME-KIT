import test from 'node:test';
import assert from 'node:assert/strict';
import { buildLagosOsmTiles, validateLagosOsmTileManifest } from '../systems/lagos-osm-world.js';

const collection={type:'FeatureCollection',features:[
 {type:'Feature',id:'way/1',properties:{osm_type:'way',osm_id:1,tags:{building:'residential','building:levels':'2'}},geometry:{type:'Polygon',coordinates:[[[3.3792,6.6018],[3.3793,6.6018],[3.3793,6.6019],[3.3792,6.6019],[3.3792,6.6018]]]}},
 {type:'Feature',id:'way/2',properties:{osm_type:'way',osm_id:2,tags:{highway:'primary',name:'Test Road',lanes:'2'}},geometry:{type:'LineString',coordinates:[[3.3790,6.6018],[3.3800,6.6018]]}},
 {type:'Feature',id:'way/3',properties:{osm_type:'way',osm_id:3,tags:{building:'commercial'}},geometry:{type:'Polygon',coordinates:[[[3.3800,6.6018],[3.3801,6.6018],[3.3801,6.6019],[3.3800,6.6019],[3.3800,6.6018]]]}}
]};
test('builds deterministic tiles from mapped road and building geometry',()=>{
 const a=buildLagosOsmTiles(collection),b=buildLagosOsmTiles(collection);
 assert.deepEqual(a,b);assert.equal(a.summary.buildingCount,2);assert.equal(a.summary.roadSegmentCount,1);
 assert.ok(validateLagosOsmTileManifest(a));
});
test('preserves building footprints and OSM source IDs',()=>{
 const m=buildLagosOsmTiles(collection),building=m.tiles.flatMap(t=>t.buildings).find(b=>b.id==='way/1');
 assert.equal(building.footprint[0].length,4);assert.equal(building.source.elementId,'way/1');
 assert.equal(building.appearance.provenance.floors,'osm-tag');
});
test('road widths use mapped lanes when explicit width is missing',()=>{
 const road=buildLagosOsmTiles(collection).tiles.flatMap(t=>t.roads)[0];
 assert.equal(road.width,6.4);assert.equal(road.widthProvenance,'derived-from-osm-lanes');
});
test('rejects malformed input and invalid manifests',()=>{
 assert.throws(()=>buildLagosOsmTiles(null));assert.equal(validateLagosOsmTileManifest({}),false);
});

test('preserves road bridge, tunnel, layer and access tags for junction logic',()=>{
 const source=structuredClone(collection);
 source.features[1].properties.tags={highway:'primary',bridge:'yes',tunnel:'no',layer:'1',access:'destination',lanes:'2'};
 const road=buildLagosOsmTiles(source).tiles.flatMap(t=>t.roads)[0];
 assert.equal(road.bridge,'yes');
 assert.equal(road.tunnel,'no');
 assert.equal(road.layer,1);
 assert.equal(road.access,'destination');
 assert.equal(road.lanes,2);
});
