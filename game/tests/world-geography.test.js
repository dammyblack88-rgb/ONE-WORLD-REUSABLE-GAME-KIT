import test from 'node:test';
import assert from 'node:assert/strict';
import { WORLD_COUNTRIES, NIGERIAN_STATES, findCountry, findNigerianState, destinationStatus } from '../systems/world-geography.js';

test('world navigation catalogue has the expected country destinations',()=>{
  assert.equal(WORLD_COUNTRIES.length,10);
  assert.equal(findCountry('NGA').name,'Nigeria');
  assert.equal(findCountry('XXX').code,'NGA');
});
test('Nigeria catalogue contains 36 states and the FCT with bounded coordinates',()=>{
  assert.equal(NIGERIAN_STATES.length,37);
  assert.equal(new Set(NIGERIAN_STATES.map(x=>x.name)).size,37);
  for(const item of NIGERIAN_STATES){
    assert.ok(item.lat>=4 && item.lat<=14, item.name);
    assert.ok(item.lon>=2 && item.lon<=15, item.name);
  }
  assert.equal(findNigerianState('Lagos').name,'Lagos');
});
test('catalogue clearly distinguishes starter scene from unbuilt destinations',()=>{
  assert.match(destinationStatus(findCountry('NGA')),/Starter scene exists/);
  assert.match(destinationStatus(findCountry('GHA')),/not playable yet/);
});
