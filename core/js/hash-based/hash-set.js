const { HashTable } = require('./hash-table');

/**
 * Hash Set implementation.
 */
class HashSet {
  constructor(size = 53) {
    this.table = new HashTable(size);
    this.count = 0;
  }

  add(value) {
    if (!this.has(value)) {
      this.table.set(value, true);
      this.count++;
    }
    return this;
  }

  has(value) {
    return this.table.get(value) === true;
  }

  delete(value) {
    const removed = this.table.delete(value);
    if (removed) this.count--;
    return removed;
  }

  size() {
    return this.count;
  }
}

module.exports = { HashSet };
