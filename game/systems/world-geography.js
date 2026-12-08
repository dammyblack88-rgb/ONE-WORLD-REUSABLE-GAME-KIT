export const WORLD_COUNTRIES = [
  { code:'NGA', name:'Nigeria', lat:9.08, lon:8.68, level:'country', status:'starter', note:'A small starter street scene exists; full verified Nigerian geography is not yet connected.' },
  { code:'GHA', name:'Ghana', lat:7.95, lon:-1.02, level:'country', status:'catalogue' },
  { code:'KEN', name:'Kenya', lat:0.02, lon:37.91, level:'country', status:'catalogue' },
  { code:'ZAF', name:'South Africa', lat:-30.56, lon:22.94, level:'country', status:'catalogue' },
  { code:'GBR', name:'United Kingdom', lat:55.38, lon:-3.44, level:'country', status:'catalogue' },
  { code:'USA', name:'United States', lat:39.83, lon:-98.58, level:'country', status:'catalogue' },
  { code:'CAN', name:'Canada', lat:56.13, lon:-106.35, level:'country', status:'catalogue' },
  { code:'BRA', name:'Brazil', lat:-10.33, lon:-53.20, level:'country', status:'catalogue' },
  { code:'IND', name:'India', lat:20.59, lon:78.96, level:'country', status:'catalogue' },
  { code:'JPN', name:'Japan', lat:36.20, lon:138.25, level:'country', status:'catalogue' }
];

export const NIGERIAN_STATES = [
  ['Abia',5.45,7.52],['Adamawa',9.33,12.40],['Akwa Ibom',5.05,7.93],['Anambra',6.22,7.07],
  ['Bauchi',10.31,9.84],['Bayelsa',4.77,6.07],['Benue',7.34,8.74],['Borno',11.83,13.15],
  ['Cross River',5.87,8.60],['Delta',5.53,5.90],['Ebonyi',6.26,8.10],['Edo',6.52,5.93],
  ['Ekiti',7.67,5.25],['Enugu',6.45,7.51],['Gombe',10.29,11.17],['Imo',5.57,7.06],
  ['Jigawa',12.23,9.56],['Kaduna',10.52,7.44],['Kano',11.99,8.52],['Katsina',12.99,7.60],
  ['Kebbi',11.68,4.07],['Kogi',7.80,6.74],['Kwara',8.97,4.56],['Lagos',6.52,3.38],
  ['Nasarawa',8.54,8.32],['Niger',9.93,5.60],['Ogun',7.00,3.58],['Ondo',7.10,5.12],
  ['Osun',7.56,4.52],['Oyo',8.00,4.00],['Plateau',9.22,9.52],['Rivers',4.85,6.92],
  ['Sokoto',13.06,5.24],['Taraba',7.99,10.77],['Yobe',12.29,11.62],['Zamfara',12.17,6.66],
  ['Federal Capital Territory (Abuja)',9.06,7.49]
].map(([name,lat,lon])=>({name,lat,lon,level:'state',status:'catalogue',note:'State centre is approximate; boundary data and a playable city package are not connected yet.'}));

export function findCountry(code) {
  return WORLD_COUNTRIES.find(item=>item.code===code) || WORLD_COUNTRIES[0];
}
export function findNigerianState(name) {
  return NIGERIAN_STATES.find(item=>item.name===name) || NIGERIAN_STATES.find(item=>item.name==='Lagos');
}
export function destinationStatus(item) {
  return item.status==='starter'
    ? 'Starter scene exists · full verified geographic region not yet connected'
    : 'Catalogue destination · not playable yet';
}
