export const ACHIEVEMENTS = Object.freeze([
  { id: 'first-step', title: 'First Steps', description: 'Begin your life in ONE WORLD.', event: 'player.started', target: 1, reward: { type: 'title', value: 'New Arrival' } },
  { id: 'first-pay', title: 'Honest Earnings', description: 'Complete your first paid job.', event: 'job.paid', target: 1, reward: { type: 'cosmetic', value: 'market-day-shirt' } },
  { id: 'rent-paid', title: 'Good Tenant', description: 'Pay rent for the first time.', event: 'rent.paid', target: 1, reward: { type: 'title', value: 'Reliable Tenant' } },
  { id: 'builder', title: 'A Place to Call Home', description: 'Complete your first home.', event: 'home.completed', target: 1, reward: { type: 'title', value: 'Home Builder' } },
  { id: 'road-traveller', title: 'The Road Calls', description: 'Reach a new verified region.', event: 'region.discovered', target: 1, reward: { type: 'badge', value: 'road-traveller' } },
  { id: 'good-neighbour', title: 'Good Neighbour', description: 'Complete five community-help activities.', event: 'community.helped', target: 5, reward: { type: 'badge', value: 'good-neighbour' } },
  { id: 'story-finished', title: 'A Story of Your Own', description: 'Complete the first official story chapter.', event: 'story.chapter.completed', target: 1, reward: { type: 'title', value: 'Story Keeper' } }
].map(item => Object.freeze(item)));

export function createAchievementState() {
  return { version: 1, counters: {}, unlocked: [], recent: [] };
}

export function recordAchievementEvent(state, event, amount = 1) {
  const current = state?.version === 1 ? state : createAchievementState();
  if (typeof event !== 'string' || !event || !Number.isFinite(amount) || amount <= 0) {
    return { state: current, unlocked: [] };
  }
  const counters = { ...current.counters, [event]: Math.min(1000000, Math.max(0, Number(current.counters[event]) || 0) + amount) };
  const already = new Set(current.unlocked);
  const unlocked = ACHIEVEMENTS.filter(item => item.event === event && counters[event] >= item.target && !already.has(item.id));
  const ids = unlocked.map(item => item.id);
  return {
    state: { version: 1, counters, unlocked: [...current.unlocked, ...ids], recent: [...current.recent, ...ids].slice(-10) },
    unlocked
  };
}

export function getAchievementProgress(state) {
  const current = state?.version === 1 ? state : createAchievementState();
  return ACHIEVEMENTS.map(item => ({
    ...item,
    progress: Math.min(item.target, Math.max(0, Number(current.counters[item.event]) || 0)),
    complete: current.unlocked.includes(item.id)
  }));
}
