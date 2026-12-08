const APP = 'ONE_WORLD_GUEST_BACKUP';
const VERSION = 1;
const MAX_BYTES = 160000;
const SAVE_KEY = 'one-world-living-lagos-save-v2';
const STORY_KEY = 'one-world-story-slot-v1';

function byteLength(value) {
  return new TextEncoder().encode(value).length;
}

function validSave(save) {
  if (!save || typeof save !== 'object' || Array.isArray(save) || save.version !== 1) return false;
  if (!save.player || !save.bus) return false;
  for (const value of [save.player.x, save.player.z, save.bus.x, save.bus.z]) {
    if (typeof value !== 'number' || !Number.isFinite(value)) return false;
  }
  if (save.cash !== undefined && (!Number.isFinite(save.cash) || save.cash < 0)) return false;
  return true;
}

function validStory(story) {
  if (story === null || story === undefined) return true;
  return !!story && typeof story === 'object' && !Array.isArray(story)
    && story.version === 1 && typeof story.chapterId === 'string'
    && Array.isArray(story.choices) && story.choices.length <= 80;
}

export function createGuestBackup({ save, story = null, createdAt = new Date().toISOString() } = {}) {
  if (!validSave(save)) throw new Error('The sandbox save is invalid or unsupported.');
  if (!validStory(story)) throw new Error('The story save is invalid or unsupported.');
  if (typeof createdAt !== 'string' || createdAt.length > 40) throw new Error('Invalid backup date.');
  const backup = { app: APP, version: VERSION, createdAt, save, story };
  const encoded = JSON.stringify(backup);
  if (byteLength(encoded) > MAX_BYTES) throw new Error('Backup is too large to export safely.');
  return backup;
}

export function encodeGuestBackup(data) {
  return JSON.stringify(createGuestBackup(data));
}

export function decodeGuestBackup(serialized) {
  if (typeof serialized !== 'string' || byteLength(serialized) > MAX_BYTES) {
    throw new Error('Backup file is too large or invalid.');
  }
  let parsed;
  try { parsed = JSON.parse(serialized); } catch { throw new Error('Backup file is not valid JSON.'); }
  if (!parsed || parsed.app !== APP || parsed.version !== VERSION) {
    throw new Error('This is not a supported ONE WORLD guest backup.');
  }
  return createGuestBackup(parsed);
}

export function getGuestBackupKeys() {
  return { saveKey: SAVE_KEY, storyKey: STORY_KEY };
}
