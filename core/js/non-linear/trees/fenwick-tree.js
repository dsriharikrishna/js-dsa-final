/**
 * Fenwick Tree (Binary Indexed Tree) for prefix sums and point updates.
 */
class FenwickTree {
  constructor(size) {
    this.size = size;
    this.tree = new Array(size + 1).fill(0);
  }

  update(index, delta) {
    let i = index + 1;
    while (i <= this.size) {
      this.tree[i] += delta;
      i += i & -i;
    }
  }

  prefixSum(index) {
    let sum = 0;
    let i = index + 1;
    while (i > 0) {
      sum += this.tree[i];
      i -= i & -i;
    }
    return sum;
  }

  rangeSum(left, right) {
    return this.prefixSum(right) - (left > 0 ? this.prefixSum(left - 1) : 0);
  }
}

module.exports = { FenwickTree };
