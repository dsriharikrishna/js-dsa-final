/**
 * Longest Increasing Subsequence (LIS) length: O(n log n) patience sorting.
 */
function longestIncreasingSubsequence(nums) {
  const tails = [];
  for (const num of nums) {
    let left = 0;
    let right = tails.length;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (tails[mid] < num) left = mid + 1;
      else right = mid;
    }
    tails[left] = num;
  }
  return tails.length;
}

module.exports = { longestIncreasingSubsequence };
