export const JOB_CATALOG = Object.freeze({
  delivery: Object.freeze({ type: 'delivery', x: 0, z: -82, reward: 2500, label: 'Customer delivery', duration: 240 }),
  market: Object.freeze({ type: 'market', x: -5, z: -108, reward: 1800, label: 'Market loading', duration: 240 }),
  cleanup: Object.freeze({ type: 'cleanup', x: 5, z: -132, reward: 1200, label: 'Street cleaning', duration: 240 })
});

export function createJob(type, catalog = JOB_CATALOG) {
  const job = catalog[type];
  return job ? { ...job, remaining: job.duration } : null;
}

export function tickJob(job, deltaSeconds) {
  if (!job) return { job: null, expired: false };
  const remaining = Math.max(0, job.remaining - Math.max(0, Number(deltaSeconds) || 0));
  return remaining === 0
    ? { job: null, expired: true }
    : { job: { ...job, remaining }, expired: false };
}

export function isAtJobDestination(job, x, z, radius = 5) {
  return !!job && Number.isFinite(x) && Number.isFinite(z) &&
    Math.hypot(x - job.x, z - job.z) <= radius;
}
