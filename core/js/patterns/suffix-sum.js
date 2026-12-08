/**
 * Suffix Sum pattern.
 */
function buildSuffixSum(nums) {
  const n = nums.length;
  const suffix = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    suffix[i] = suffix[i + 1] + nums[i];
  }
  return suffix;
}

module.exports = { buildSuffixSum };
