/**
 * LFU (Least Frequently Used) Cache in O(1) average time.
 */
class LFUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.minFreq = 0;
    this.keyToVal = new Map();
    this.keyToFreq = new Map();
    this.freqToKeys = new Map();
  }

  get(key) {
    if (!this.keyToVal.has(key)) return -1;
    this._increaseFreq(key);
    return this.keyToVal.get(key);
  }

  put(key, value) {
    if (this.capacity <= 0) return;
    if (this.keyToVal.has(key)) {
      this.keyToVal.set(key, value);
      this._increaseFreq(key);
      return;
    }
    if (this.keyToVal.size >= this.capacity) {
      this._evictMinFreq();
    }
    this.keyToVal.set(key, value);
    this.keyToFreq.set(key, 1);
    if (!this.freqToKeys.has(1)) this.freqToKeys.set(1, new Set());
    this.freqToKeys.get(1).add(key);
    this.minFreq = 1;
  }

  _increaseFreq(key) {
    const freq = this.keyToFreq.get(key);
    this.keyToFreq.set(key, freq + 1);
    const keys = this.freqToKeys.get(freq);
    keys.delete(key);
    if (keys.size === 0) {
      this.freqToKeys.delete(freq);
      if (this.minFreq === freq) this.minFreq++;
    }
    if (!this.freqToKeys.has(freq + 1)) this.freqToKeys.set(freq + 1, new Set());
    this.freqToKeys.get(freq + 1).add(key);
  }

  _evictMinFreq() {
    const keys = this.freqToKeys.get(this.minFreq);
    const evictKey = keys.values().next().value;
    keys.delete(evictKey);
    if (keys.size === 0) this.freqToKeys.delete(this.minFreq);
    this.keyToVal.delete(evictKey);
    this.keyToFreq.delete(evictKey);
  }
}

module.exports = { LFUCache };
