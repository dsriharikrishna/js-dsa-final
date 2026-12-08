const { HashTable } = require('./hash-table');

/**
 * Hash Map wrapper around HashTable.
 */
class HashMap {
  constructor(size = 53) {
    this.table = new HashTable(size);
    this.count = 0;
  }

  set(key, value) {
    if (this.table.get(key) === undefined) this.count++;
    this.table.set(key, value);
    return this;
  }

  get(key) {
    return this.table.get(key);
  }

  has(key) {
    return this.table.get(key) !== undefined;
  }

  delete(key) {
    const removed = this.table.delete(key);
    if (removed) this.count--;
    return removed;
  }

  size() {
    return this.count;
  }
}

module.exports = { HashMap };
