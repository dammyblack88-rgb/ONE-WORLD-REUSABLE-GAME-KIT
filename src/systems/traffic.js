const distance = (a,b) => Math.hypot((b.x ?? 0)-(a.x ?? 0), (b.z ?? 0)-(a.z ?? 0));
export class TrafficSystem {
  constructor({ events = null } = {}) { this.events = events; this.vehicles = new Map(); }
  register(id, vehicle, route, { speed = 8, loop = true, arrivalRadius = 2 } = {}) {
    if (this.vehicles.has(id)) throw new Error('Vehicle already registered: ' + id);
    if (!Array.isArray(route) || route.length < 2) throw new Error('Route requires two or more waypoints');
    this.vehicles.set(id, { id, vehicle, route, index: 0, speed, loop, arrivalRadius });
  }
  unregister(id) { return this.vehicles.delete(id); }
  update(deltaSeconds, moveVehicle) {
    for (const r of this.vehicles.values()) {
      if (distance(r.vehicle.position, r.route[r.index]) <= r.arrivalRadius) {
        r.index++;
        if (r.index >= r.route.length) {
          if (!r.loop) { this.vehicles.delete(r.id); this.events?.emit('traffic:route-complete', { id: r.id }); continue; }
          r.index = 0;
        }
      }
      moveVehicle(r.vehicle, r.route[r.index], r.speed, Math.max(0, deltaSeconds));
    }
  }
  get count() { return this.vehicles.size; }
}