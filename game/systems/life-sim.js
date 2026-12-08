export const HOUSE_REQUIREMENTS = Object.freeze({
  foundation: Object.freeze({ sand: 4, cement: 2, blocks: 0 }),
  walls: Object.freeze({ sand: 6, cement: 6, blocks: 40 }),
  roof: Object.freeze({ sand: 0, cement: 2, blocks: 0 })
});

export function canAfford(balance, cost) {
  return Number.isFinite(balance) && Number.isFinite(cost) && balance >= 0 && cost >= 0 && balance >= cost;
}

export function accrueDailyBills({ rentDue = 0, electricityDue = 0, solarInstalled = false, houseBuilt = false } = {}) {
  return {
    rentDue: Math.max(0, Number(rentDue) || 0) + (houseBuilt ? 0 : 800),
    electricityDue: Math.max(0, Number(electricityDue) || 0) + (solarInstalled ? 0 : 500)
  };
}

export function hasHouseMaterials(materials = {}, requirement = {}) {
  return ['sand', 'cement', 'blocks'].every(key =>
    (Number(materials[key]) || 0) >= (Number(requirement[key]) || 0)
  );
}

export function consumeHouseMaterials(materials = {}, requirement = {}) {
  if (!hasHouseMaterials(materials, requirement)) {
    throw new Error('Insufficient construction materials');
  }
  return {
    sand: Math.max(0, Number(materials.sand) || 0) - (Number(requirement.sand) || 0),
    cement: Math.max(0, Number(materials.cement) || 0) - (Number(requirement.cement) || 0),
    blocks: Math.max(0, Number(materials.blocks) || 0) - (Number(requirement.blocks) || 0)
  };
}

export function nextConstructionStage(stage) {
  return Math.min(3, Math.max(0, Math.floor(Number(stage) || 0)) + 1);
}
