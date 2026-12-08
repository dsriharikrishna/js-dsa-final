/**
 * Difference Array pattern for O(1) range updates.
 */
class DifferenceArray {
  constructor(nums) {
    this.diff = new Array(nums.length + 1).fill(0);
    for (let i = 0; i < nums.length; i++) {
      this.addRange(i, i, nums[i]);
    }
  }

  addRange(left, right, val) {
    this.diff[left] += val;
    if (right + 1 < this.diff.length) this.diff[right + 1] -= val;
  }

  result() {
    const res = new Array(this.diff.length - 1).fill(0);
    let curr = 0;
    for (let i = 0; i < res.length; i++) {
      curr += this.diff[i];
      res[i] = curr;
    }
    return res;
  }
}

module.exports = { DifferenceArray };
