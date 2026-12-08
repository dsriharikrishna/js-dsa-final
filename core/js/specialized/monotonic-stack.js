/**
 * Monotonic Stack (increasing by default; pass false for decreasing).
 */
class MonotonicStack {
  constructor(increasing = true) {
    this.stack = [];
    this.increasing = increasing;
  }

  push(value) {
    while (
      this.stack.length > 0 &&
      (this.increasing ? this.stack[this.stack.length - 1] > value : this.stack[this.stack.length - 1] < value)
    ) {
      this.stack.pop();
    }
    this.stack.push(value);
    return this;
  }

  pop() {
    return this.stack.pop();
  }

  peek() {
    return this.stack[this.stack.length - 1];
  }

  toArray() {
    return [...this.stack];
  }
}

module.exports = { MonotonicStack };
