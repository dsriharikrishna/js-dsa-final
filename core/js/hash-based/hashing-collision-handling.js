/**
 * Open Addressing Hash Table (Linear Probing) demonstrating collision handling.
 */
class LinearProbingHashTable {
  constructor(capacity = 16) {
    this.capacity = capacity;
    this.keys = new Array(capacity).fill(null);
    this.values = new Array(capacity).fill(undefined);
    this.DELETED = Symbol('DELETED');
  }

  _hash(key) {
    const str = String(key);
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash * 31 + str.charCodeAt(i)) % this.capacity;
    }
    return hash;
  }

  set(key, value) {
    let idx = this._hash(key);
    for (let i = 0; i < this.capacity; i++) {
      const probe = (idx + i) % this.capacity;
      if (this.keys[probe] === null || this.keys[probe] === this.DELETED || this.keys[probe] === key) {
        this.keys[probe] = key;
        this.values[probe] = value;
        return true;
      }
    }
    return false;
  }

  get(key) {
    let idx = this._hash(key);
    for (let i = 0; i < this.capacity; i++) {
      const probe = (idx + i) % this.capacity;
      if (this.keys[probe] === null) return undefined;
      if (this.keys[probe] === key) return this.values[probe];
    }
    return undefined;
  }
}

module.exports = { LinearProbingHashTable };
