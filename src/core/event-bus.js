export class EventBus {
  #listeners = new Map();
  on(type, listener) {
    if (typeof listener !== 'function') throw new TypeError('listener must be a function');
    const set = this.#listeners.get(type) ?? new Set();
    set.add(listener); this.#listeners.set(type, set);
    return () => this.off(type, listener);
  }
  once(type, listener) {
    let off; off = this.on(type, payload => { off(); listener(payload); }); return off;
  }
  off(type, listener) {
    const set = this.#listeners.get(type); if (!set) return false;
    const removed = set.delete(listener); if (!set.size) this.#listeners.delete(type); return removed;
  }
  emit(type, payload) {
    const set = this.#listeners.get(type); if (!set) return 0;
    for (const fn of [...set]) fn(payload); return set.size;
  }
  clear(type) { type === undefined ? this.#listeners.clear() : this.#listeners.delete(type); }
}