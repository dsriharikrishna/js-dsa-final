/**
 * Circular Queue (Fixed-capacity Ring Buffer) implementation.
 */
class CircularQueue {
  constructor(capacity) {
    if (capacity <= 0) throw new Error('Capacity must be greater than 0');
    this.capacity = capacity;
    this.items = new Array(capacity);
    this.front = 0;
    this.rear = -1;
    this.count = 0;
  }

  enqueue(value) {
    if (this.isFull()) return false;
    this.rear = (this.rear + 1) % this.capacity;
    this.items[this.rear] = value;
    this.count++;
    return true;
  }

  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.items[this.front];
    this.items[this.front] = undefined;
    this.front = (this.front + 1) % this.capacity;
    this.count--;
    return value;
  }

  peek() {
    return this.isEmpty() ? undefined : this.items[this.front];
  }

  isEmpty() {
    return this.count === 0;
  }

  isFull() {
    return this.count === this.capacity;
  }

  size() {
    return this.count;
  }
}

module.exports = { CircularQueue };
