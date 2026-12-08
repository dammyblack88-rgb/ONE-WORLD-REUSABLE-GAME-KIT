export const OPPORTUNITIES = Object.freeze([
  Object.freeze({ id: 'delivery-rumour', title: 'A customer needs a delivery', teaser: 'A shopkeeper has been asking around for a reliable rider.', job: 'delivery' }),
  Object.freeze({ id: 'market-call', title: 'Market loading work', teaser: 'Traders are looking for extra hands before the next rush.', job: 'market' }),
  Object.freeze({ id: 'street-contract', title: 'A neighbourhood clean-up', teaser: 'A local organiser is paying people to clear a busy street.', job: 'cleanup' })
]);

export function createMissionDirector({ firstDropSeconds = 75, repeatEverySeconds = 210 } = {}) {
  return { elapsed: 0, nextDropAt: firstDropSeconds, repeatEverySeconds, cursor: 0, current: null, history: [] };
}

export function tickMissionDirector(state, deltaSeconds) {
  if (!state || state.current || !Number.isFinite(deltaSeconds) || deltaSeconds <= 0) {
    return { state, dropped: null };
  }
  const elapsed = state.elapsed + deltaSeconds;
  if (elapsed < state.nextDropAt) return { state: { ...state, elapsed }, dropped: null };
  const opportunity = OPPORTUNITIES[state.cursor % OPPORTUNITIES.length];
  const next = {
    ...state,
    elapsed,
    cursor: state.cursor + 1,
    nextDropAt: elapsed + state.repeatEverySeconds,
    current: opportunity
  };
  return { state: next, dropped: opportunity };
}

export function dismissOpportunity(state) {
  if (!state?.current) return state;
  return { ...state, history: [...state.history, state.current.id], current: null };
}

export function acceptOpportunity(state) {
  if (!state?.current) return { state, job: null };
  const job = state.current.job;
  return { state: dismissOpportunity(state), job };
}
