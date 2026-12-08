export const LAGOS_HOUSING_TYPES = Object.freeze({
  faceMeIFaceYou: Object.freeze({
    id: 'face-me-i-face-you', label: 'Face-me-I-face-you compound', privateRooms: true,
    sharedFacilities: ['courtyard', 'toilet', 'bathroom', 'water-point'], typicalToiletOptions: ['shared-flush', 'shared-pit-latrine'],
    description: 'A row of small private rooms facing one another across a shared courtyard.'
  }),
  roomAndParlour: Object.freeze({
    id: 'room-and-parlour', label: 'Room and parlour', privateRooms: true,
    sharedFacilities: [], typicalToiletOptions: ['private-flush', 'shared-flush'],
    description: 'A compact self-contained or semi-self-contained home; facilities depend on the building.'
  }),
  bungalow: Object.freeze({
    id: 'bungalow', label: 'Family bungalow', privateRooms: true,
    sharedFacilities: [], typicalToiletOptions: ['private-flush', 'private-pit-latrine'],
    description: 'A detached family home with its own compound.'
  }),
  tenement: Object.freeze({
    id: 'tenement', label: 'Tenement compound', privateRooms: true,
    sharedFacilities: ['courtyard', 'toilet', 'bathroom', 'water-point'], typicalToiletOptions: ['shared-flush', 'shared-pit-latrine'],
    description: 'Multiple households share compound facilities.'
  })
});

export const TOILET_TYPES = Object.freeze({
  'shared-flush': Object.freeze({ label: 'Shared outdoor flush toilet', indoor: false, flush: true, shared: true }),
  'shared-pit-latrine': Object.freeze({ label: 'Shared outdoor pit toilet', indoor: false, flush: false, shared: true }),
  'private-flush': Object.freeze({ label: 'Private indoor flush toilet', indoor: true, flush: true, shared: false }),
  'private-pit-latrine': Object.freeze({ label: 'Private outdoor pit toilet', indoor: false, flush: false, shared: false })
});

export function createHousingProfile(type = 'faceMeIFaceYou', toiletType) {
  const definition = LAGOS_HOUSING_TYPES[type];
  if (!definition) throw new Error('Unknown Lagos housing type');
  const selectedToilet = toiletType || definition.typicalToiletOptions[0];
  if (!definition.typicalToiletOptions.includes(selectedToilet)) throw new Error('Toilet type does not match this housing profile');
  return {
    version: 1, type, toiletType: selectedToilet,
    sharedFacilities: [...definition.sharedFacilities],
    householdCount: type === 'faceMeIFaceYou' ? 8 : type === 'tenement' ? 12 : 1,
    waterAvailable: true,
    toiletCleanliness: 75,
    queueLength: 0
  };
}

export function useSharedToilet(profile, { queueLength = 0, cleanlinessChange = -1 } = {}) {
  if (!profile || profile.version !== 1 || !TOILET_TYPES[profile.toiletType]) throw new Error('Invalid housing profile');
  return {
    ...profile,
    queueLength: Math.max(0, Math.floor(Number(queueLength) || 0)),
    toiletCleanliness: Math.max(0, Math.min(100, profile.toiletCleanliness + (Number(cleanlinessChange) || 0)))
  };
}
