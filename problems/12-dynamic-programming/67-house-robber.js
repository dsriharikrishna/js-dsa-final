/**
 * 67. House Robber (Medium)
 */
function rob(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const n of nums) {
    const curr = Math.max(prev1, prev2 + n);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

module.exports = { rob };
