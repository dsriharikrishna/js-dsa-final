class CircularNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

/**
 * Circular Linked List implementation.
 */
class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(value) {
    const node = new CircularNode(value);
    if (!this.head) {
      this.head = node;
      this.tail = node;
      node.next = node;
    } else {
      this.tail.next = node;
      this.tail = node;
      this.tail.next = this.head;
    }
    this.length++;
    return this;
  }

  prepend(value) {
    const node = new CircularNode(value);
    if (!this.head) {
      this.head = node;
      this.tail = node;
      node.next = node;
    } else {
      node.next = this.head;
      this.head = node;
      this.tail.next = this.head;
    }
    this.length++;
    return this;
  }

  removeFirst() {
    if (!this.head) return undefined;
    const removed = this.head;
    if (this.length === 1) {
      this.head = null;
      this.tail = null;
    } else {
      this.head = this.head.next;
      this.tail.next = this.head;
    }
    this.length--;
    return removed.value;
  }

  toArray() {
    const result = [];
    if (!this.head) return result;
    let curr = this.head;
    for (let i = 0; i < this.length; i++) {
      result.push(curr.value);
      curr = curr.next;
    }
    return result;
  }
}

module.exports = { CircularLinkedList, CircularNode };
