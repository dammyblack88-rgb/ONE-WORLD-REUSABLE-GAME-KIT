export const STORY_CHAPTERS = Object.freeze([
  Object.freeze({
    id: 'lagos-first-call',
    title: 'The First Call',
    setting: 'Maryland, Lagos',
    summary: 'A familiar face brings an unexpected opportunity. What you do with it is up to you.',
    opening: 'The morning traffic is building. Your phone vibrates. An old neighbour, Tunde, says a shop owner at the market needs help before the afternoon rush.',
    scenes: Object.freeze({
      start: Object.freeze({ text: 'Tunde offers to introduce you to the shop owner. You have very little money, but a chance to make a name for yourself.', choices: Object.freeze([
        Object.freeze({ id: 'meet-owner', label: 'Go and meet the shop owner', next: 'market' }),
        Object.freeze({ id: 'ask-questions', label: 'Ask Tunde what the work involves', next: 'questions' }),
        Object.freeze({ id: 'decline', label: 'Thank him and carry on with your day', next: 'free-roam' })
      ]) }),
      questions: Object.freeze({ text: 'Tunde explains that the owner needs a dependable person, not someone who makes promises. He offers to vouch for you.', choices: Object.freeze([
        Object.freeze({ id: 'accept-introduction', label: 'Accept the introduction', next: 'market' }),
        Object.freeze({ id: 'go-alone', label: 'Find your own way there', next: 'market-alone' })
      ]) }),
      market: Object.freeze({ text: 'The owner listens to you and offers a small paid trial. Your first decision is whether to take the honest work or negotiate for a better deal.', choices: Object.freeze([
        Object.freeze({ id: 'take-trial', label: 'Take the paid trial', next: 'ending-earned' }),
        Object.freeze({ id: 'negotiate', label: 'Ask for clearer terms first', next: 'ending-negotiated' })
      ]) }),
      'market-alone': Object.freeze({ text: 'You reach the market without an introduction. The owner is cautious, but agrees to hear you out.', choices: Object.freeze([
        Object.freeze({ id: 'be-patient', label: 'Explain your situation calmly', next: 'ending-earned' }),
        Object.freeze({ id: 'walk-away', label: 'Leave and keep looking', next: 'free-roam' })
      ]) }),
      'ending-earned': Object.freeze({ text: 'You earn a small opportunity and a reputation for showing up. The next chapter will build on your choices.', ending: 'earned' }),
      'ending-negotiated': Object.freeze({ text: 'You establish clear terms. The owner respects your confidence and asks you to return later.', ending: 'negotiated' }),
      'free-roam': Object.freeze({ text: 'You leave the conversation behind. The city is still yours to explore; this story can be revisited.', ending: 'declined' })
    })
  })
]);

export function createStoryState(chapterId = STORY_CHAPTERS[0].id) {
  const chapter = STORY_CHAPTERS.find(item => item.id === chapterId);
  if (!chapter) throw new Error('Unknown story chapter.');
  return { version: 1, chapterId, sceneId: 'start', choices: [], status: 'active' };
}

export function getStoryScene(state) {
  const chapter = STORY_CHAPTERS.find(item => item.id === state?.chapterId);
  if (!chapter) return null;
  const scene = chapter.scenes[state.sceneId];
  return scene ? { chapter, scene } : null;
}

export function chooseStoryOption(state, choiceId) {
  const found = getStoryScene(state);
  if (!found || state.status !== 'active') throw new Error('This story is not active.');
  const choice = found.scene.choices?.find(item => item.id === choiceId);
  if (!choice) throw new Error('That choice is not available in this scene.');
  const nextScene = found.chapter.scenes[choice.next];
  if (!nextScene) throw new Error('Story destination is missing.');
  const nextState = { ...state, sceneId: choice.next, choices: [...state.choices, { sceneId: state.sceneId, choiceId }], status: nextScene.ending ? 'completed' : 'active' };
  return { state: nextState, scene: nextScene, completed: nextState.status === 'completed' };
}
