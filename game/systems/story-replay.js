import { createStoryState, getStoryScene, chooseStoryOption } from './story-mode.js';
const REPLAY_VERSION = 1;
const MAX_CHOICES = 80;
const SAFE_ID = /^[a-z0-9][a-z0-9-]{0,63}$/;

export function createStoryReplay({ chapterId, choices = [], ending = null } = {}) {
  if (typeof chapterId !== 'string' || !SAFE_ID.test(chapterId)) throw new Error('Invalid story chapter ID.');
  if (!Array.isArray(choices) || choices.length > MAX_CHOICES) throw new Error('Story replay has too many choices.');
  const cleanChoices = choices.map(item => {
    if (!item || typeof item.sceneId !== 'string' || !SAFE_ID.test(item.sceneId) || typeof item.choiceId !== 'string' || !SAFE_ID.test(item.choiceId)) {
      throw new Error('Story replay contains an invalid choice.');
    }
    return { sceneId: item.sceneId, choiceId: item.choiceId };
  });
  if (ending !== null && (typeof ending !== 'string' || !SAFE_ID.test(ending))) throw new Error('Invalid story ending.');
  return Object.freeze({ app: 'ONE_WORLD_STORY_REPLAY', version: REPLAY_VERSION, chapterId, choices: cleanChoices, ending });
}

export function encodeStoryReplay(replay) {
  const safe = createStoryReplay(replay);
  return JSON.stringify(safe);
}

export function decodeStoryReplay(serialized) {
  if (typeof serialized !== 'string' || serialized.length > 24000) throw new Error('Story replay file is too large or invalid.');
  let parsed;
  try { parsed = JSON.parse(serialized); } catch { throw new Error('Story replay is not valid JSON.'); }
  if (parsed.app !== 'ONE_WORLD_STORY_REPLAY' || parsed.version !== REPLAY_VERSION) throw new Error('Unsupported story replay format.');
  return createStoryReplay(parsed);
}

export function replayStoryChoices(replay, choose) {
  const safe = createStoryReplay(replay);
  if (typeof choose !== 'function') throw new Error('A story choice handler is required.');
  for (const choice of safe.choices) choose(choice.sceneId, choice.choiceId);
  return safe.ending;
}

export function validateStoryReplay(replay) {
  const safe = createStoryReplay(replay);
  let state;
  try { state = createStoryState(safe.chapterId); }
  catch { throw new Error('This replay belongs to an unsupported story chapter.'); }
  for (const item of safe.choices) {
    if (state.status !== 'active' || item.sceneId !== state.sceneId) {
      throw new Error('Story replay choices do not follow the chapter timeline.');
    }
    try { state = chooseStoryOption(state, item.choiceId).state; }
    catch { throw new Error('Story replay contains a choice that is not available.'); }
  }
  const found = getStoryScene(state);
  const actualEnding = found?.scene.ending ?? null;
  if (state.status === 'active' || actualEnding !== safe.ending) {
    throw new Error('Story replay is incomplete or its ending does not match.');
  }
  return Object.freeze({ replay: safe, ending: actualEnding, finalScene: found.scene });
}
