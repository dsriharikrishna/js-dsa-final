/**
 * Sliding Window pattern: maximum sum of a subarray of size k.
 */
function maxSumSubarrayK(nums, k) {
  if (nums.length < k) return null;
  let windowSum = 0;
  for (let i = 0; i < k; i++) windowSum += nums[i];
  let maxSum = windowSum;
  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i] - nums[i - k];
    maxSum = Math.max(maxSum, windowSum);
  }
  return maxSum;
}

module.exports = { maxSumSubarrayK };
