/**
 * Kadane's Algorithm: maximum subarray sum in O(n) time, O(1) space.
 */
function kadaneMaxSubarray(nums) {
  let curr = nums[0];
  let best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}

module.exports = { kadaneMaxSubarray };
