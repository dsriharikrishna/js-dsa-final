/**
 * Hash Table using separate chaining.
 */
class HashTable {
  constructor(size = 53) {
    this.buckets = Array.from({ length: size }, () => []);
  }

  _hash(key) {
    const str = String(key);
    let total = 0;
    for (let i = 0; i < str.length; i++) {
      total = (total * 31 + str.charCodeAt(i)) % this.buckets.length;
    }
    return total;
  }

  set(key, value) {
    const idx = this._hash(key);
    const bucket = this.buckets[idx];
    for (const pair of bucket) {
      if (pair[0] === key) {
        pair[1] = value;
        return this;
      }
    }
    bucket.push([key, value]);
    return this;
  }

  get(key) {
    const bucket = this.buckets[this._hash(key)];
    for (const [k, v] of bucket) {
      if (k === key) return v;
    }
    return undefined;
  }

  delete(key) {
    const bucket = this.buckets[this._hash(key)];
    const idx = bucket.findIndex(([k]) => k === key);
    if (idx === -1) return false;
    bucket.splice(idx, 1);
    return true;
  }
}

module.exports = { HashTable };
