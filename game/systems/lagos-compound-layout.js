import { LAGOS_HOUSING_TYPES, createHousingProfile } from './lagos-housing.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const positive = (value, fallback) => Number.isFinite(Number(value)) && Number(value) > 0 ? Number(value) : fallback;

function seededRandom(seed) {
  let state = (Number(seed) >>> 0) || 1;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function placement(id, kind, x, z, width, depth, rotation = 0, extra = {}) {
  return { id, kind, x: Number(x.toFixed(2)), z: Number(z.toFixed(2)), width, depth, rotation, ...extra };
}

/**
 * Creates a deterministic, engine-independent compound site plan in metres.
 * It describes placements; a renderer must turn these into instanced meshes.
 */
export function generateLagosCompoundLayout({
  type = 'faceMeIFaceYou',
  seed = 1,
  width = 34,
  depth = 26,
  householdCount,
  includeShop = true
} = {}) {
  const definition = LAGOS_HOUSING_TYPES[type];
  if (!definition) throw new Error('Unknown Lagos compound type');
  width = clamp(positive(width, 34), 18, 80);
  depth = clamp(positive(depth, 26), 16, 80);
  const profile = createHousingProfile(type);
  const requestedHomes = Number.isFinite(Number(householdCount)) ? Math.floor(Number(householdCount)) : profile.householdCount;
  const homes = clamp(requestedHomes, 1, 24);
  const random = seededRandom(seed);
  const buildings = [];
  const rooms = [];
  const facilities = [];
  const infrastructure = [];
  const gate = placement('main-gate', 'compound-gate', 0, depth / 2, 4.2, 0.45, 0);
  const wall = 0.25;
  const roomWidth = clamp((width - 8) / Math.ceil(homes / 2), 3.2, 5.4);
  const roomDepth = 5.2;
  const rowZ = type === 'bungalow' ? [-depth * 0.16] : [-depth * 0.27, depth * 0.06];

  if (type === 'bungalow') {
    const cols = Math.ceil(Math.sqrt(homes));
    for (let i = 0; i < homes; i++) {
      const col = i % cols, row = Math.floor(i / cols);
      rooms.push(placement(`home-${i + 1}`, 'private-home-unit',
        -((cols - 1) * 4.8) / 2 + col * 4.8,
        -depth * 0.12 + row * 5.5, 4.4, 5.0, 0));
    }
    buildings.push(placement('main-house', 'bungalow-shell', 0, -depth * 0.12, Math.min(width - 8, cols * 4.8 + 1), Math.min(depth * 0.55, Math.ceil(homes / cols) * 5.5 + 1)));
  } else {
    const firstRowCount = Math.ceil(homes / 2);
    for (let i = 0; i < homes; i++) {
      const row = i < firstRowCount ? 0 : 1;
      const index = row === 0 ? i : i - firstRowCount;
      const count = row === 0 ? firstRowCount : homes - firstRowCount;
      const gap = (width - 8) / Math.max(1, count);
      const x = -width / 2 + 4 + gap * (index + 0.5);
      rooms.push(placement(`room-${i + 1}`, 'rental-room', x, rowZ[row], Math.min(roomWidth, gap - 0.35), roomDepth, row === 0 ? 0 : Math.PI, { doorFacesCourtyard: true }));
    }
    buildings.push(
      placement('room-row-a', 'single-storey-room-block', 0, rowZ[0], width - 7, roomDepth + 0.5),
      placement('room-row-b', 'single-storey-room-block', 0, rowZ[1], width - 7, roomDepth + 0.5)
    );
  }

  if (definition.sharedFacilities.includes('courtyard')) {
    facilities.push(placement('shared-courtyard', 'open-courtyard', 0, -depth * 0.08, width - 10, depth * 0.28));
  }
  if (definition.sharedFacilities.includes('toilet')) {
    facilities.push(placement('shared-toilet', 'toilet-block', width * 0.34, -depth * 0.22, 3.2, 2.8));
  } else {
    facilities.push(placement('private-toilet', 'private-toilet-zone', width * 0.3, -depth * 0.22, 2.4, 2.2));
  }
  if (definition.sharedFacilities.includes('bathroom')) {
    facilities.push(placement('shared-bathroom', 'bathroom-block', width * 0.34, -depth * 0.04, 3.2, 2.8));
  }
  facilities.push(placement('water-point', 'borehole-or-tap-point', -width * 0.3, -depth * 0.05, 1.6, 1.6));
  facilities.push(placement('generator-pad', 'ventilated-generator-pad', -width * 0.34, depth * 0.22, 2.2, 1.8));
  facilities.push(placement('waste-point', 'covered-waste-collection-point', width * 0.27, depth * 0.25, 1.8, 1.8));

  if (includeShop && random() > 0.28) {
    facilities.push(placement('street-kiosk', 'small-frontage-kiosk', -width * 0.32, depth * 0.34, 2.6, 2.0));
  }

  infrastructure.push(
    placement('front-drain', 'open-drain-segment', 0, depth / 2 - 0.8, width - 1, 0.45),
    placement('left-drain', 'open-drain-segment', -width / 2 + 0.8, 0, 0.45, depth - 1),
    placement('right-drain', 'open-drain-segment', width / 2 - 0.8, 0, 0.45, depth - 1),
    placement('pole-front-left', 'utility-pole', -width * 0.42, depth / 2 + 1.8, 0.35, 0.35),
    placement('pole-front-right', 'utility-pole', width * 0.42, depth / 2 + 1.8, 0.35, 0.35),
    placement('gate', 'compound-gate', gate.x, gate.z, gate.width, gate.depth)
  );

  return {
    version: 1,
    source: 'procedural-layout',
    units: 'metres',
    type,
    seed: Number(seed) >>> 0,
    bounds: { width, depth },
    householdCount: homes,
    housingProfile: { ...profile, householdCount: homes },
    buildings,
    rooms,
    facilities,
    infrastructure,
    metadata: {
      approximate: true,
      rendererRequired: true,
      generatedFrom: 'layout-rules-not-surveyed-parcels',
      variation: Number(random().toFixed(4)),
      wallThickness: wall
    }
  };
}

export function validateLagosCompoundLayout(layout) {
  if (!layout || layout.version !== 1 || layout.units !== 'metres') return false;
  if (!LAGOS_HOUSING_TYPES[layout.type] || !Number.isFinite(layout.seed)) return false;
  if (!layout.bounds || !Number.isFinite(layout.bounds.width) || !Number.isFinite(layout.bounds.depth)) return false;
  for (const key of ['buildings', 'rooms', 'facilities', 'infrastructure']) {
    if (!Array.isArray(layout[key])) return false;
    if (layout[key].some(item => !item.id || !item.kind || !Number.isFinite(item.x) || !Number.isFinite(item.z) || item.width <= 0 || item.depth <= 0)) return false;
  }
  return layout.rooms.length === layout.householdCount;
}
