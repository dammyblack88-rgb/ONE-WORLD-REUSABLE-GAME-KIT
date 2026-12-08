export class EconomySystem {
  constructor({ events = null, startingBalance = 0 } = {}) {
    this.events = events; this.wallets = new Map(); this.ledger = []; this.nextId = 1; this.startingBalance = startingBalance;
  }
  createWallet(id, balance = this.startingBalance) {
    if (this.wallets.has(id)) throw new Error('Wallet already exists: ' + id);
    if (!Number.isFinite(balance) || balance < 0) throw new RangeError('Invalid starting balance');
    this.wallets.set(id, balance); return balance;
  }
  balance(id) { return this.wallets.get(id) ?? null; }
  transact(id, amount, reason = 'transaction') {
    if (!this.wallets.has(id)) return { ok: false, error: 'wallet-not-found' };
    if (!Number.isFinite(amount) || amount === 0) return { ok: false, error: 'invalid-amount' };
    const before = this.wallets.get(id), after = before + amount;
    if (after < 0) return { ok: false, error: 'insufficient-funds' };
    this.wallets.set(id, after);
    const entry = { id: this.nextId++, actorId: id, amount, reason, before, after, timestamp: Date.now() };
    this.ledger.push(entry); this.events?.emit('economy:transaction', entry); return { ok: true, entry };
  }
  history(id) { return this.ledger.filter(x => x.actorId === id).map(x => ({ ...x })); }
}