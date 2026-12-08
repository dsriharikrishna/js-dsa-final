/**
 * Simple Queue (FIFO) implementation.
 */
class SimpleQueue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(value) {
    this.items.push(value);
    return this;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.items[this.head];
    this.head++;
    if (this.head > 64 && this.head * 2 >= this.items.length) {
      this.items = this.items.slice(this.head);
      this.head = 0;
    }
    return value;
  }

  peek() {
    return this.isEmpty() ? undefined : this.items[this.head];
  }

  isEmpty() {
    return this.size() === 0;
  }

  size() {
    return this.items.length - this.head;
  }

  toArray() {
    return this.items.slice(this.head);
  }
}

module.exports = { SimpleQueue };
