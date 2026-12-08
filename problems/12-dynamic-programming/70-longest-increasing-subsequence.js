/**
 * 70. Longest Increasing Subsequence (Medium)
 */
function lengthOfLIS(nums) {
  const tails = [];
  for (const num of nums) {
    let l = 0;
    let r = tails.length;
    while (l < r) {
      const mid = Math.floor((l + r) / 2);
      if (tails[mid] < num) l = mid + 1;
      else r = mid;
    }
    tails[l] = num;
  }
  return tails.length;
}

module.exports = { lengthOfLIS };
