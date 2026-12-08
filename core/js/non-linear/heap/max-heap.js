const { BinaryHeap } = require('./binary-heap');

/**
 * Max Heap implementation.
 */
class MaxHeap extends BinaryHeap {
  constructor() {
    super((a, b) => b - a);
  }
}

module.exports = { MaxHeap };
