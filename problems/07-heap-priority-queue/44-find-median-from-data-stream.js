/**
 * 44. Find Median from Data Stream (Hard)
 */
class MedianFinder {
  constructor() {
    this.nums = [];
  }

  addNum(num) {
    let l = 0;
    let r = this.nums.length;
    while (l < r) {
      const mid = Math.floor((l + r) / 2);
      if (this.nums[mid] < num) l = mid + 1;
      else r = mid;
    }
    this.nums.splice(l, 0, num);
  }

  findMedian() {
    const n = this.nums.length;
    const mid = Math.floor(n / 2);
    return n % 2 === 1 ? this.nums[mid] : (this.nums[mid - 1] + this.nums[mid]) / 2;
  }
}

module.exports = { MedianFinder };
