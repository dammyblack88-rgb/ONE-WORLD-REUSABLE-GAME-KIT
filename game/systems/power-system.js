export const POWER_ASSETS = Object.freeze({
  solar: Object.freeze({ cost: 25000, generationKw: 1.2 }),
  generator: Object.freeze({ cost: 18000, generationKw: 2.5, fuelCapacityLitres: 10, litresPerHour: 0.7 }),
  battery: Object.freeze({ cost: 12000, capacityKwh: 3, maxChargeKw: 1.2, maxDischargeKw: 1.5 })
});

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const finite = (value, fallback = 0) => Number.isFinite(Number(value)) ? Number(value) : fallback;

export function createPowerState(seed = {}) {
  const assets = seed.assets || {};
  const batteryCapacityKwh = assets.battery ? POWER_ASSETS.battery.capacityKwh : 0;
  return {
    version: 1,
    assets: {
      solar: !!assets.solar,
      generator: !!assets.generator,
      battery: !!assets.battery
    },
    batteryKwh: clamp(finite(seed.batteryKwh), 0, batteryCapacityKwh),
    generatorFuelLitres: clamp(finite(seed.generatorFuelLitres), 0, assets.generator ? POWER_ASSETS.generator.fuelCapacityLitres : 0),
    outageMinutes: Math.max(0, Math.floor(finite(seed.outageMinutes))),
    gridMinutes: Math.max(0, Math.floor(finite(seed.gridMinutes))),
    energyServedKwh: Math.max(0, finite(seed.energyServedKwh))
  };
}

export function installPowerAsset(state, asset) {
  if (!state || state.version !== 1 || !Object.hasOwn(POWER_ASSETS, asset)) {
    throw new Error('Unknown power asset or invalid power state');
  }
  if (state.assets[asset]) return { state: createPowerState(state), installed: false, reason: 'already-installed' };
  const next = createPowerState(state);
  next.assets[asset] = true;
  if (asset === 'battery') next.batteryKwh = 0;
  if (asset === 'generator') next.generatorFuelLitres = 0;
  return { state: next, installed: true, cost: POWER_ASSETS[asset].cost };
}

export function refuelGenerator(state, litres) {
  if (!state || state.version !== 1 || !state.assets.generator) throw new Error('Install a generator first');
  const amount = finite(litres, -1);
  if (amount <= 0) throw new Error('Fuel amount must be positive');
  const next = createPowerState(state);
  const added = Math.min(amount, POWER_ASSETS.generator.fuelCapacityLitres - next.generatorFuelLitres);
  next.generatorFuelLitres += added;
  return { state: next, addedLitres: added };
}

export function tickPowerSystem(state, {
  minutes = 1,
  gridAvailable = true,
  solarSunlight = 0.8,
  loadKw = 0.35,
  generatorEnabled = true
} = {}) {
  if (!state || state.version !== 1) throw new Error('Invalid power state');
  const durationMinutes = clamp(finite(minutes, 1), 0, 1440);
  const hours = durationMinutes / 60;
  const load = clamp(finite(loadKw), 0, 20);
  const next = createPowerState(state);
  const solarKw = next.assets.solar ? POWER_ASSETS.solar.generationKw * clamp(finite(solarSunlight), 0, 1) : 0;
  const generatorCanRun = next.assets.generator && generatorEnabled && next.generatorFuelLitres > 0;
  const generatorKw = generatorCanRun ? POWER_ASSETS.generator.generationKw : 0;
  const gridKw = gridAvailable ? 5 : 0;
  let supplyKwh = (solarKw + generatorKw + gridKw) * hours;
  const demandKwh = load * hours;
  let batteryDelta = 0;

  if (next.assets.battery && supplyKwh > demandKwh) {
    const surplus = supplyKwh - demandKwh;
    const charge = Math.min(surplus, POWER_ASSETS.battery.maxChargeKw * hours,
      POWER_ASSETS.battery.capacityKwh - next.batteryKwh);
    next.batteryKwh += charge;
    batteryDelta = charge;
  } else if (next.assets.battery && supplyKwh < demandKwh) {
    const deficit = demandKwh - supplyKwh;
    const discharge = Math.min(deficit, POWER_ASSETS.battery.maxDischargeKw * hours, next.batteryKwh);
    next.batteryKwh -= discharge;
    supplyKwh += discharge;
    batteryDelta = -discharge;
  }

  const served = Math.min(demandKwh, supplyKwh);
  const unserved = Math.max(0, demandKwh - served);
  if (!gridAvailable) next.outageMinutes += Math.round(durationMinutes);
  else next.gridMinutes += Math.round(durationMinutes);
  if (generatorCanRun) {
    next.generatorFuelLitres = Math.max(0, next.generatorFuelLitres - POWER_ASSETS.generator.litresPerHour * hours);
  }
  next.energyServedKwh += served;
  return {
    state: next,
    suppliedKwh: served,
    unservedKwh: unserved,
    batteryDeltaKwh: batteryDelta,
    solarGeneratedKwh: solarKw * hours,
    generatorGeneratedKwh: generatorKw * hours,
    gridGeneratedKwh: gridKw * hours,
    powered: unserved < 1e-9
  };
}

export function getPowerSummary(state) {
  if (!state || state.version !== 1) throw new Error('Invalid power state');
  return {
    solar: state.assets.solar,
    generator: state.assets.generator,
    battery: state.assets.battery,
    batteryPercent: state.assets.battery ? Math.round(state.batteryKwh / POWER_ASSETS.battery.capacityKwh * 100) : 0,
    generatorFuelPercent: state.assets.generator ? Math.round(state.generatorFuelLitres / POWER_ASSETS.generator.fuelCapacityLitres * 100) : 0,
    outageMinutes: state.outageMinutes,
    gridMinutes: state.gridMinutes,
    energyServedKwh: Number(state.energyServedKwh.toFixed(3))
  };
}
