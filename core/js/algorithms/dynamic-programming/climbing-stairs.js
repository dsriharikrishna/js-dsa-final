/**
 * Climbing Stairs: number of distinct ways to reach step n (1 or 2 steps).
 */
function climbStairs(n) {
  if (n <= 2) return n;
  let prev2 = 1;
  let prev1 = 2;
  for (let i = 3; i <= n; i++) {
    [prev2, prev1] = [prev1, prev2 + prev1];
  }
  return prev1;
}

module.exports = { climbStairs };
