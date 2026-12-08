export const LAGOS_REFERENCE_PLACES = Object.freeze([
  { id: 'unilag-akoka', name: 'University of Lagos (UNILAG)', area: 'Akoka, Yaba', kind: 'university', latitude: 6.5158, longitude: 3.3895, status: 'reference-only', note: 'Campus reference point; detailed campus roads, buildings and access routes still require licensed/open map data and verification.' },
  { id: 'unilag-main-gate', name: 'UNILAG Main Gate area', area: 'Akoka, Yaba', kind: 'campus-landmark', latitude: 6.5152, longitude: 3.3890, status: 'reference-only' },
  { id: 'unilag-senate-building', name: 'UNILAG Senate Building area', area: 'Akoka, Yaba', kind: 'campus-landmark', latitude: 6.5172, longitude: 3.3908, status: 'reference-only' },
  { id: 'unilag-sports-centre', name: 'UNILAG Sports Centre area', area: 'Akoka, Yaba', kind: 'campus-landmark', latitude: 6.5185, longitude: 3.3925, status: 'reference-only' },
  { id: 'unilag-lagoon-front', name: 'UNILAG Lagoon Front area', area: 'Akoka, Yaba', kind: 'campus-landmark', latitude: 6.5190, longitude: 3.3970, status: 'reference-only' }
]);

export function findLagosReferencePlace(id) {
  return LAGOS_REFERENCE_PLACES.find(place => place.id === id) || null;
}

export function getPlacesByArea(area) {
  const key = String(area || '').trim().toLowerCase();
  return LAGOS_REFERENCE_PLACES.filter(place => place.area.toLowerCase() === key);
}
