import { inferLagosBuildingAppearance } from './lagos-building-appearance.js';

const EARTH_RADIUS_M = 6378137;
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const tileKey = (x,z,size)=>`${Math.floor(x/size)}_${Math.floor(z/size)}`;
function project(lon,lat,originLon,originLat){
  const rad=Math.PI/180, cos=Math.cos(originLat*rad);
  return {x:(lon-originLon)*rad*EARTH_RADIUS_M*cos,z:-(lat-originLat)*rad*EARTH_RADIUS_M};
}
function validPoint(p){return Array.isArray(p)&&p.length>=2&&Number.isFinite(Number(p[0]))&&Number.isFinite(Number(p[1]));}
function ringArea(points){
  let area=0; for(let i=0,j=points.length-1;i<points.length;j=i++) area+=points[j].x*points[i].z-points[i].x*points[j].z;
  return area/2;
}
function cleanRing(points){
  const out=[]; for(const p of points){if(!out.length||Math.hypot(p.x-out[out.length-1].x,p.z-out[out.length-1].z)>.02)out.push(p);}
  if(out.length>2&&Math.hypot(out[0].x-out[out.length-1].x,out[0].z-out[out.length-1].z)<.02)out.pop();
  return out.length>=3&&Math.abs(ringArea(out))>.5?out:null;
}
function featureId(f){return `${f.type||'feature'}/${f.id??'unknown'}`;}
function featureTags(f){return f?.properties?.tags||f?.tags||f?.properties||{};}
function isBuilding(f){return Boolean(featureTags(f).building)&&['Polygon','MultiPolygon'].includes(f.geometry?.type);}
function isRoad(f){return ['LineString','MultiLineString'].includes(f.geometry?.type)&&/^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|service|living_street|road)$/i.test(featureTags(f).highway||'');}

/**
 * Converts an Overpass-style GeoJSON FeatureCollection into deterministic,
 * metric world tiles. Coordinates are local to the chosen pilot origin.
 * Building rings are retained as footprints; this module does not invent
 * surveyed facade detail or silently alter OSM geometry.
 */
export function buildLagosOsmTiles(collection,{origin=[3.3792,6.6018],tileSize=250,seed=1,neighbourhood='Maryland'}={}){
  if(!collection||collection.type!=='FeatureCollection'||!Array.isArray(collection.features))throw new Error('Expected a GeoJSON FeatureCollection');
  if(!validPoint(origin)||!Number.isFinite(tileSize)||tileSize<50||tileSize>1000)throw new Error('Invalid origin or tile size');
  const tiles=new Map(), warnings=[];
  const ensure=(key)=>{if(!tiles.has(key))tiles.set(key,{id:key,bounds:null,roads:[],buildings:[],sourceFeatureCount:0});return tiles.get(key);};
  for(const f of collection.features){
    if(!f?.geometry||!f.properties)continue;
    const props=f.properties||{}, osmType=props.osm_type||props.type||'way', osmId=props.osm_id??props.id??f.id;
    const id=`${osmType}/${osmId??'unknown'}`, tags=featureTags(f);
    if(isBuilding(f)){
      const polygon=f.geometry.type==='Polygon'?f.geometry.coordinates:f.geometry.coordinates[0];
      const rings=polygon.map(r=>cleanRing(r.filter(validPoint).map(([lon,lat])=>project(Number(lon),Number(lat),origin[0],origin[1]))));
      if(!rings[0]){warnings.push({id,reason:'invalid-building-outer-ring'});continue;}
      const appearance=inferLagosBuildingAppearance({sourceId:id,tags,neighbourhood,seed});
      const xs=rings[0].map(p=>p.x),zs=rings[0].map(p=>p.z);
      const minX=Math.min(...xs),maxX=Math.max(...xs),minZ=Math.min(...zs),maxZ=Math.max(...zs);
      const cx=(minX+maxX)/2,cz=(minZ+maxZ)/2;
      const key=tileKey(cx,cz,tileSize),tile=ensure(key);
      tile.buildings.push({id,source:{provider:'OpenStreetMap',elementId:id,tags:{...tags}},footprint:rings,bounds:{minX,minZ,maxX,maxZ},appearance});
      tile.sourceFeatureCount++;
    }else if(isRoad(f)){
      const lines=f.geometry.type==='LineString'?[f.geometry.coordinates]:f.geometry.coordinates;
      for(let li=0;li<lines.length;li++){
        const points=lines[li].filter(validPoint).map(([lon,lat])=>project(Number(lon),Number(lat),origin[0],origin[1]));
        if(points.length<2)continue;
        const cx=points.reduce((s,p)=>s+p.x,0)/points.length,cz=points.reduce((s,p)=>s+p.z,0)/points.length;
        const tile=ensure(tileKey(cx,cz,tileSize));
        const highway=String(tags.highway||'residential');
        const lanes=Number(tags.lanes);
        const width=Number(tags.width);
        const estimatedWidth=Number.isFinite(width)&&width>0?width:Number.isFinite(lanes)&&lanes>0?lanes*3.2:({motorway:14,trunk:12,primary:10,secondary:8,tertiary:7,residential:5,service:3.5,living_street:4}[highway]||5);
        tile.roads.push({id:`${id}#${li}`,sourceId:id,name:tags.name||null,highway,oneway:tags.oneway||'no',surface:tags.surface||null,lanes:Number.isFinite(lanes)&&lanes>0?lanes:null,bridge:tags.bridge||null,tunnel:tags.tunnel||null,layer:Number.isFinite(Number(tags.layer))?Number(tags.layer):0,access:tags.access||null,width:clamp(estimatedWidth,2.5,32),widthProvenance:tags.width?'osm-tag':tags.lanes?'derived-from-osm-lanes':'road-class-estimate',points});
        tile.sourceFeatureCount++;
      }
    }
  }
  const result=[...tiles.values()].sort((a,b)=>a.id.localeCompare(b.id));
  for(const tile of result){
    const all=[...tile.buildings.flatMap(b=>b.footprint[0]),...tile.roads.flatMap(r=>r.points)];
    if(all.length)tile.bounds={minX:Math.min(...all.map(p=>p.x)),minZ:Math.min(...all.map(p=>p.z)),maxX:Math.max(...all.map(p=>p.x)),maxZ:Math.max(...all.map(p=>p.z))};
    tile.buildings.sort((a,b)=>a.id.localeCompare(b.id));tile.roads.sort((a,b)=>a.id.localeCompare(b.id));
  }
  return {schemaVersion:1,world:'ONE-WORLD',source:{provider:'OpenStreetMap',licence:'ODbL-1.0',originWgs84:origin,projection:'local-equirectangular-metric',tileSizeMetres:tileSize,attribution:'© OpenStreetMap contributors'},tiles:result,warnings,summary:{tileCount:result.length,buildingCount:result.reduce((n,t)=>n+t.buildings.length,0),roadSegmentCount:result.reduce((n,t)=>n+t.roads.length,0)}};
}

export function validateLagosOsmTileManifest(manifest){
  if(!manifest||manifest.schemaVersion!==1||manifest.source?.provider!=='OpenStreetMap'||!Array.isArray(manifest.tiles))return false;
  const ids=new Set();
  for(const t of manifest.tiles){if(!t.id||ids.has(t.id)||!Array.isArray(t.roads)||!Array.isArray(t.buildings))return false;ids.add(t.id);
    for(const b of t.buildings)if(!b.id||!Array.isArray(b.footprint)||!b.footprint[0]||b.footprint[0].length<3||!Number.isFinite(b.appearance?.heightMetres))return false;
    for(const r of t.roads)if(!r.id||!Array.isArray(r.points)||r.points.length<2||!Number.isFinite(r.width))return false;
  }return true;
}
