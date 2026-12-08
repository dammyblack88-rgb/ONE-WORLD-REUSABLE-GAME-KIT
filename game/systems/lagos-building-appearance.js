const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const hash = value => {
  const s = String(value ?? '');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
};
function randomFrom(seed) {
  let state = seed || 1;
  return () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
}
const pick = (r, values) => values[Math.floor(r() * values.length)];

const PALETTES = {
  residential: ['#d9c5a1','#c5b49a','#d6d0bd','#c88e68','#b8c5b0','#e0d6c2','#a9b4b8','#d2b4a0'],
  commercial: ['#d9d0bd','#b9c3c4','#d6b36b','#c88e68','#aeb8a8','#d7c9b5'],
  industrial: ['#aaa99f','#b8b1a2','#8d9694','#b8a58c'],
  institutional: ['#d8d1bf','#c6b99e','#b9c5b8','#d2c5a9']
};
const ROOFS = ['flat-parapet','corrugated-metal','hipped-concrete','gable-sheet'];
const CONDITIONS = ['well-kept','lived-in','weathered','neglected'];

function classify(tags = {}) {
  const b = String(tags.building || '').toLowerCase();
  const use = String(tags.landuse || tags.shop || tags.amenity || tags.building_use || '').toLowerCase();
  if (/industrial|warehouse|factory/.test(b + ' ' + use)) return 'industrial';
  if (/commercial|retail|office|shop|market/.test(b + ' ' + use)) return 'commercial';
  if (/school|university|hospital|government|public/.test(b + ' ' + use)) return 'institutional';
  return 'residential';
}

/**
 * Deterministic Lagos-aware appearance inference for one mapped OSM building.
 * It never changes the source footprint. Inferred properties carry provenance.
 */
export function inferLagosBuildingAppearance({
  sourceId, tags = {}, neighbourhood = 'lagos-mainland', seed = 1
} = {}) {
  const stableId = sourceId ?? 'unidentified-building';
  const r = randomFrom(hash(`${stableId}|${neighbourhood}|${seed}`));
  const category = classify(tags);
  const rawLevels = Number(tags['building:levels']);
  const rawHeight = Number.parseFloat(tags.height);
  const hasTaggedLevels = Number.isFinite(rawLevels) && rawLevels > 0;
  const hasTaggedHeight = Number.isFinite(rawHeight) && rawHeight > 0;
  const floors = clamp(hasTaggedLevels ? Math.round(rawLevels) : category === 'commercial' ? 1 + Math.floor(r()*4) : 1 + Math.floor(r()*3), 1, 12);
  const heightMetres = hasTaggedHeight ? rawHeight : hasTaggedLevels ? floors * 3.1 : floors * (category === 'industrial' ? 4.2 : 3.05);
  const palette = PALETTES[category];
  const roof = tags['roof:shape'] ? String(tags['roof:shape']) : pick(r, ROOFS);
  const roofMaterial = tags['roof:material'] ? String(tags['roof:material']) : pick(r, ['long-span-metal','corrugated-metal','concrete','tile']);
  const material = tags['building:material'] ? String(tags['building:material']) : pick(r, ['painted-render','concrete-block','plaster','exposed-block']);
  const condition = pick(r, CONDITIONS);
  const style = pick(r, category === 'residential'
    ? ['compound','walk-up','bungalow','tenement','mixed-use']
    : category === 'commercial' ? ['shopfront','mixed-use','office-block'] : ['utility-block','institutional-block']);
  const facade = {
    paint: pick(r, palette),
    accent: pick(r, ['#8d5945','#496b65','#b08a43','#565c67','#8c765f']),
    windowPattern: pick(r, ['paired','vertical','wide','irregular']),
    balcony: floors > 1 && category === 'residential' && r() > 0.35,
    shopfront: category === 'commercial' || (tags.shop != null),
    perimeterWall: category === 'residential' && r() > 0.45,
    roofTank: category === 'residential' && r() > 0.28,
    satelliteDish: category === 'residential' && r() > 0.55,
    airConditioning: floors > 1 && r() > 0.45
  };
  return {
    source: { provider: 'OpenStreetMap', elementId: String(stableId), tags: { ...tags } },
    category, style, floors, heightMetres: Number(heightMetres.toFixed(2)),
    roof, roofMaterial, material, condition, facade,
    provenance: {
      category: tags.building || tags.shop || tags.amenity ? 'osm-tag' : 'procedural-inference',
      floors: hasTaggedLevels ? 'osm-tag' : 'procedural-inference',
      height: hasTaggedHeight ? 'osm-tag' : hasTaggedLevels ? 'derived-from-osm-levels' : 'procedural-inference',
      roof: tags['roof:shape'] ? 'osm-tag' : 'procedural-inference',
      appearance: 'procedural-inference',
      confidence: hasTaggedHeight || hasTaggedLevels ? 'medium' : 'low'
    }
  };
}

export function createLagosBuildingStyleKey(sourceId, seed = 1) {
  return hash(`${sourceId ?? 'unidentified-building'}|${seed}`).toString(16).padStart(8, '0');
}
