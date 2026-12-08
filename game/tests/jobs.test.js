import test from 'node:test';
import assert from 'node:assert/strict';
import { JOB_CATALOG, createJob, tickJob, isAtJobDestination } from '../systems/jobs.js';

test('job catalogue creates independent timed jobs with fixed rewards', () => {
  const delivery = createJob('delivery');
  assert.equal(delivery.reward, 2500);
  assert.equal(delivery.remaining, 240);
  delivery.remaining = 1;
  assert.equal(JOB_CATALOG.delivery.duration, 240);
  assert.equal(createJob('unknown'), null);
});

test('jobs only pay after reaching the destination; route expiry is explicit', () => {
  const job = createJob('market');
  assert.equal(isAtJobDestination(job, 1, -108), false);
  assert.equal(isAtJobDestination(job, -5, -108), true);
  assert.deepEqual(tickJob(job, 239), { job: { ...job, remaining: 1 }, expired: false });
  assert.deepEqual(tickJob(job, 240), { job: null, expired: true });
});

test('job timer ignores negative elapsed time', () => {
  const job = createJob('cleanup');
  assert.equal(tickJob(job, -20).job.remaining, 240);
});
