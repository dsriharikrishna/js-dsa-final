/**
 * Segment Tree for range sum queries and point updates.
 */
class SegmentTree {
  constructor(nums) {
    this.n = nums.length;
    this.tree = new Array(4 * this.n).fill(0);
    if (this.n > 0) this._build(nums, 0, 0, this.n - 1);
  }

  _build(nums, node, start, end) {
    if (start === end) {
      this.tree[node] = nums[start];
      return;
    }
    const mid = Math.floor((start + end) / 2);
    this._build(nums, 2 * node + 1, start, mid);
    this._build(nums, 2 * node + 2, mid + 1, end);
    this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
  }

  update(index, value, node = 0, start = 0, end = this.n - 1) {
    if (start === end) {
      this.tree[node] = value;
      return;
    }
    const mid = Math.floor((start + end) / 2);
    if (index <= mid) this.update(index, value, 2 * node + 1, start, mid);
    else this.update(index, value, 2 * node + 2, mid + 1, end);
    this.tree[node] = this.tree[2 * node + 1] + this.tree[2 * node + 2];
  }

  query(left, right, node = 0, start = 0, end = this.n - 1) {
    if (right < start || left > end) return 0;
    if (left <= start && end <= right) return this.tree[node];
    const mid = Math.floor((start + end) / 2);
    return (
      this.query(left, right, 2 * node + 1, start, mid) +
      this.query(left, right, 2 * node + 2, mid + 1, end)
    );
  }
}

module.exports = { SegmentTree };
