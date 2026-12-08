/**
 * 69. Maximum Product Subarray (Medium)
 */
function maxProduct(nums) {
  let minProd = nums[0];
  let maxProd = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const n = nums[i];
    if (n < 0) [minProd, maxProd] = [maxProd, minProd];
    maxProd = Math.max(n, maxProd * n);
    minProd = Math.min(n, minProd * n);
    best = Math.max(best, maxProd);
  }
  return best;
}

module.exports = { maxProduct };
