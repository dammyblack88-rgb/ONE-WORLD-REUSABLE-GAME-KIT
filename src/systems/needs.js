const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
export class NeedsSystem {
  constructor({ events = null, rates = {} } = {}) {
    this.events = events; this.rates = { hunger: 0.12, thirst: 0.2, energy: -0.08, ...rates }; this.actors = new Map();
  }
  addActor(id, initial = {}) {
    if (this.actors.has(id)) throw new Error('Actor already exists: ' + id);
    this.actors.set(id, { hunger: 0, thirst: 0, energy: 100, ...initial }); return this.get(id);
  }
  removeActor(id) { return this.actors.delete(id); }
  get(id) { const s = this.actors.get(id); return s ? { ...s } : null; }
  update(deltaSeconds) {
    const mins = Math.max(0, deltaSeconds) / 60; if (!mins) return;
    for (const [id, s] of this.actors) {
      const before = { ...s };
      s.hunger = clamp(s.hunger + this.rates.hunger * mins, 0, 100);
      s.thirst = clamp(s.thirst + this.rates.thirst * mins, 0, 100);
      s.energy = clamp(s.energy + this.rates.energy * mins, 0, 100);
      for (const key of Object.keys(s)) if (Math.floor(before[key] / 10) !== Math.floor(s[key] / 10))
        this.events?.emit('needs:changed', { id, key, value: s[key] });
    }
  }
  satisfy(id, need, amount) {
    const s = this.actors.get(id); if (!s || !['hunger','thirst','energy'].includes(need)) return false;
    s[need] = clamp(s[need] + (need === 'energy' ? 1 : -1) * Math.abs(amount), 0, 100);
    this.events?.emit('needs:changed', { id, key: need, value: s[need] }); return true;
  }
}