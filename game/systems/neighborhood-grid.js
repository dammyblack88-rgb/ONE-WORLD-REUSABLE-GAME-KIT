export const GRID_EVENT = Object.freeze({ OUTAGE: 'outage', RESTORED: 'restored', FLICKER: 'flicker' });

export function createNeighborhoodGridState(seed = {}) {
  return {
    version: 1,
    gridAvailable: seed.gridAvailable !== false,
    generatorRunning: !!seed.generatorRunning,
    generatorAutoMode: seed.generatorAutoMode !== false,
    generatorStartInMinutes: 0,
    generatorStopInMinutes: 0,
    outageMinutes: Math.max(0, Number(seed.outageMinutes) || 0),
    restoredMinutes: Math.max(0, Number(seed.restoredMinutes) || 0),
    lastEvent: 'stable',
    reactions: []
  };
}

export function applyGridEvent(state, event) {
  if (!state || state.version !== 1 || !Object.values(GRID_EVENT).includes(event)) {
    throw new Error('Invalid neighbourhood grid event');
  }
  const next = { ...state, reactions: [] };
  if (event === GRID_EVENT.OUTAGE) {
    next.gridAvailable = false;
    next.lastEvent = 'power-cut';
    next.generatorStopInMinutes = 0;
    next.generatorStartInMinutes = next.generatorAutoMode && !next.generatorRunning ? 2 : 0;
    next.reactions.push('NEPA takes light. The compound goes quiet for a moment.');
    if (next.generatorAutoMode && !next.generatorRunning) next.reactions.push('You hear neighbours checking their generators.');
    else if (next.generatorRunning) next.reactions.push('Your generator keeps the house powered.');
  } else if (event === GRID_EVENT.RESTORED) {
    next.gridAvailable = true;
    next.lastEvent = 'power-restored';
    next.generatorStartInMinutes = 0;
    next.generatorStopInMinutes = next.generatorRunning ? 2 : 0;
    next.reactions.push('NEPA brings light back. Fans and street lights come alive.');
    if (next.generatorRunning) next.reactions.push('A neighbour calls out: “NEPA don bring light! Off your gen!”');
    else next.reactions.push('Generators around the compound begin shutting down.');
  } else {
    next.lastEvent = 'voltage-flicker';
    next.reactions.push('The lights flicker. Someone checks the switch and waits to see if power stays.');
    if (next.generatorRunning) next.reactions.push('The generator keeps running until the grid stabilises.');
  }
  return next;
}

export function advanceNeighborhoodGrid(state, minutes = 1) {
  if (!state || state.version !== 1) throw new Error('Invalid neighbourhood grid state');
  const elapsed = Math.max(0, Math.min(1440, Number(minutes) || 0));
  const next = { ...state, reactions: [] };
  if (!next.gridAvailable) next.outageMinutes += elapsed;
  else next.restoredMinutes += elapsed;
  if (!next.gridAvailable && next.generatorStartInMinutes > 0) {
    next.generatorStartInMinutes = Math.max(0, next.generatorStartInMinutes - elapsed);
    if (next.generatorStartInMinutes === 0 && next.generatorAutoMode) {
      next.generatorRunning = true;
      next.reactions.push('Your generator starts up and the house lights come back on.');
    }
  }
  if (next.gridAvailable && next.generatorStopInMinutes > 0) {
    next.generatorStopInMinutes = Math.max(0, next.generatorStopInMinutes - elapsed);
    if (next.generatorStopInMinutes === 0 && next.generatorRunning) {
      next.generatorRunning = false;
      next.reactions.push('You switch off the generator as public power returns.');
    }
  }
  return next;
}

export function setGeneratorAutoMode(state, enabled) {
  if (!state || state.version !== 1) throw new Error('Invalid neighbourhood grid state');
  return { ...state, generatorAutoMode: !!enabled, generatorStartInMinutes: 0 };
}
