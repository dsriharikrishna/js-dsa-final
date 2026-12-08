/**
 * Monotonic Queue (increasing by default; pass false for decreasing).
 */
class MonotonicQueue {
  constructor(increasing = true) {
    this.deque = [];
    this.increasing = increasing;
  }

  push(value) {
    while (
      this.deque.length > 0 &&
      (this.increasing ? this.deque[this.deque.length - 1] > value : this.deque[this.deque.length - 1] < value)
    ) {
      this.deque.pop();
    }
    this.deque.push(value);
    return this;
  }

  pop(value) {
    if (this.deque.length > 0 && this.deque[0] === value) {
      return this.deque.shift();
    }
    return undefined;
  }

  front() {
    return this.deque[0];
  }

  toArray() {
    return [...this.deque];
  }
}

module.exports = { MonotonicQueue };
