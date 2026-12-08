/**
 * 1D DP example: Maximum Subarray Sum (Kadane's Algorithm).
 */
function maxSubarraySum(nums) {
  let curr = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}

module.exports = { maxSubarraySum };
