/**
 * House Robber: maximum amount without robbing adjacent houses.
 */
function houseRobber(nums) {
  let prev2 = 0;
  let prev1 = 0;
  for (const num of nums) {
    const curr = Math.max(prev1, prev2 + num);
    prev2 = prev1;
    prev1 = curr;
  }
  return prev1;
}

module.exports = { houseRobber };
