/**
 * Sparse Table for O(1) static range minimum queries (RMQ).
 */
class SparseTable {
  constructor(arr) {
    this.n = arr.length;
    this.log = new Array(this.n + 1).fill(0);
    for (let i = 2; i <= this.n; i++) {
      this.log[i] = this.log[Math.floor(i / 2)] + 1;
    }

    const k = this.log[this.n] + 1;
    this.st = Array.from({ length: this.n }, () => new Array(k).fill(Infinity));
    for (let i = 0; i < this.n; i++) this.st[i][0] = arr[i];

    for (let j = 1; j < k; j++) {
      for (let i = 0; i + (1 << j) <= this.n; i++) {
        this.st[i][j] = Math.min(this.st[i][j - 1], this.st[i + (1 << (j - 1))][j - 1]);
      }
    }
  }

  queryMin(left, right) {
    const j = this.log[right - left + 1];
    return Math.min(this.st[left][j], this.st[right - (1 << j) + 1][j]);
  }
}

module.exports = { SparseTable };
