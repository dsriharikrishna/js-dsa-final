const { BinaryHeap } = require('./binary-heap');

/**
 * Min Heap implementation.
 */
class MinHeap extends BinaryHeap {
  constructor() {
    super((a, b) => a - b);
  }
}

module.exports = { MinHeap };
