const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const numberOr = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;

/**
 * Local, deterministic neighbourhood sanitation simulation.
 * Values are gameplay indicators (0–100), not medical or engineering measurements.
 */
export function createSanitationState({
  householdCount = 8,
  toiletCondition = 82,
  toiletCleanliness = 72,
  waterReserve = 65,
  drainBlockage = 18,
  wasteLoad = 22
} = {}) {
  const households = clamp(Math.floor(numberOr(householdCount, 8)), 1, 100);
  const state = {
    version: 1,
    day: 0,
    householdCount: households,
    toiletCondition: clamp(numberOr(toiletCondition, 82), 0, 100),
    toiletCleanliness: clamp(numberOr(toiletCleanliness, 72), 0, 100),
    waterReserve: clamp(numberOr(waterReserve, 65), 0, 100),
    drainBlockage: clamp(numberOr(drainBlockage, 18), 0, 100),
    wasteLoad: clamp(numberOr(wasteLoad, 22), 0, 100),
    standingWater: 0,
    sanitationRisk: 'low',
    lastEvents: []
  };
  state.sanitationRisk = riskFor(state);
  return state;
}

function assertState(state) {
  if (!state || state.version !== 1 || !Number.isInteger(state.day) ||
      !Number.isInteger(state.householdCount) || state.householdCount < 1 ||
      !['toiletCondition', 'toiletCleanliness', 'waterReserve', 'drainBlockage', 'wasteLoad', 'standingWater']
        .every(key => Number.isFinite(state[key]) && state[key] >= 0 && state[key] <= 100)) {
    throw new Error('Invalid sanitation state');
  }
}

function riskFor(state) {
  const score =
    (100 - state.toiletCleanliness) * 0.25 +
    (100 - state.toiletCondition) * 0.18 +
    (100 - state.waterReserve) * 0.18 +
    state.drainBlockage * 0.17 +
    state.wasteLoad * 0.12 +
    state.standingWater * 0.1;
  return score >= 65 ? 'high' : score >= 38 ? 'moderate' : 'low';
}

/** Advance one simulated day. Inputs are bounded to prevent runaway values. */
export function advanceSanitationDay(state, {
  waterDelivery = 0,
  toiletUsesPerHousehold = 2,
  cleaningEffort = 0,
  drainClearing = 0,
  wastePickup = 0,
  toiletRepair = 0,
  rainMillimetres = 0
} = {}) {
  assertState(state);
  const households = state.householdCount;
  const water = clamp(numberOr(waterDelivery), 0, 100);
  const uses = clamp(numberOr(toiletUsesPerHousehold, 2), 0, 12);
  const cleaning = clamp(numberOr(cleaningEffort), 0, 100);
  const clearing = clamp(numberOr(drainClearing), 0, 100);
  const pickup = clamp(numberOr(wastePickup), 0, 100);
  const repair = clamp(numberOr(toiletRepair), 0, 100);
  const rain = clamp(numberOr(rainMillimetres), 0, 300);

  const waterDemand = Math.min(35, households * uses * 0.22);
  const waterReserve = clamp(state.waterReserve + water - waterDemand, 0, 100);
  const useWear = Math.min(8, households * uses * 0.035);
  const toiletCondition = clamp(state.toiletCondition - useWear + repair * 0.55, 0, 100);
  const waterPenalty = waterReserve < 20 ? 7 : waterReserve < 40 ? 3 : 0;
  const toiletCleanliness = clamp(state.toiletCleanliness - households * uses * 0.12 - waterPenalty + cleaning * 0.65, 0, 100);

  const wasteGenerated = Math.min(24, households * 0.75);
  const wasteLoad = clamp(state.wasteLoad + wasteGenerated - pickup * 0.72, 0, 100);
  const blockageAdded = Math.max(0, wasteLoad - 55) * 0.055 + (rain > 80 ? 1.5 : 0);
  const drainBlockage = clamp(state.drainBlockage + blockageAdded - clearing * 0.72, 0, 100);
  const runoff = Math.max(0, rain - 25) * 0.22;
  const standingWater = clamp(state.standingWater * 0.55 + runoff * (0.25 + drainBlockage / 100), 0, 100);

  const next = {
    ...state,
    day: state.day + 1,
    waterReserve: Number(waterReserve.toFixed(2)),
    toiletCondition: Number(toiletCondition.toFixed(2)),
    toiletCleanliness: Number(toiletCleanliness.toFixed(2)),
    wasteLoad: Number(wasteLoad.toFixed(2)),
    drainBlockage: Number(drainBlockage.toFixed(2)),
    standingWater: Number(standingWater.toFixed(2))
  };
  next.sanitationRisk = riskFor(next);
  next.lastEvents = [];
  if (next.waterReserve < 20) next.lastEvents.push('Water is critically low');
  if (next.toiletCleanliness < 30) next.lastEvents.push('Shared toilet needs urgent cleaning');
  if (next.toiletCondition < 30) next.lastEvents.push('Toilet fixture needs repair');
  if (next.wasteLoad > 75) next.lastEvents.push('Waste collection is overdue');
  if (next.drainBlockage > 70) next.lastEvents.push('Drain is heavily blocked');
  if (next.standingWater > 45) next.lastEvents.push('Standing water is affecting the compound');
  return next;
}

const ACTIONS = Object.freeze({
  cleanToilet: { cost: 1200, field: 'toiletCleanliness', gain: 38 },
  repairToilet: { cost: 4500, field: 'toiletCondition', gain: 42 },
  refillWater: { cost: 1800, field: 'waterReserve', gain: 55 },
  clearDrain: { cost: 2500, field: 'drainBlockage', gain: -48 },
  collectWaste: { cost: 1600, field: 'wasteLoad', gain: -52 }
});

/** Apply a paid maintenance action; returns a new state and remaining wallet balance. */
export function performSanitationMaintenance(state, action, walletBalance) {
  assertState(state);
  const job = ACTIONS[action];
  const balance = Math.max(0, numberOr(walletBalance));
  if (!job) throw new Error('Unknown sanitation maintenance action');
  if (balance < job.cost) return { ok: false, reason: 'insufficient-funds', cost: job.cost, walletBalance: balance, state: { ...state } };
  const next = { ...state, [job.field]: clamp(state[job.field] + job.gain, 0, 100), lastEvents: [] };
  if (job.field === 'drainBlockage') next.standingWater = Number((next.standingWater * 0.65).toFixed(2));
  next.sanitationRisk = riskFor(next);
  next.lastEvents = [`Maintenance completed: ${action}`];
  return { ok: true, cost: job.cost, walletBalance: balance - job.cost, state: next };
}

export function getSanitationSummary(state) {
  assertState(state);
  return {
    day: state.day,
    sanitationRisk: state.sanitationRisk,
    toiletStatus: state.toiletCondition < 30 && state.toiletCleanliness < 35 ? 'broken-and-dirty' : state.toiletCondition < 30 ? 'broken' : state.toiletCleanliness < 35 ? 'dirty' : state.toiletCleanliness < 60 ? 'needs-cleaning' : 'usable',
    waterStatus: state.waterReserve < 20 ? 'critical' : state.waterReserve < 45 ? 'low' : 'available',
    drainStatus: state.drainBlockage > 70 ? 'blocked' : state.drainBlockage > 35 ? 'partly-blocked' : 'flowing',
    wasteStatus: state.wasteLoad > 75 ? 'overflowing' : state.wasteLoad > 40 ? 'needs-collection' : 'managed',
    standingWater: state.standingWater,
    events: [...state.lastEvents]
  };
}
