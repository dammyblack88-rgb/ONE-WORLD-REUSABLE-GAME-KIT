export class EntityRegistry {
  #items = new Map();
  add(id, entity, tags = []) {
    if (!id || this.#items.has(id)) throw new Error('Entity id must be unique and non-empty');
    const record = { id, entity, tags: new Set(tags) }; this.#items.set(id, record); return record;
  }
  get(id) { return this.#items.get(id)?.entity ?? null; }
  has(id) { return this.#items.has(id); }
  remove(id) { return this.#items.delete(id); }
  byTag(tag) { return [...this.#items.values()].filter(x => x.tags.has(tag)).map(x => x.entity); }
  entries() { return [...this.#items.values()]; }
  get size() { return this.#items.size; }
  clear() { this.#items.clear(); }
}