/**
 * 29. Koko Eating Bananas (Medium)
 */
function minEatingSpeed(piles, h) {
  let l = 1;
  let r = Math.max(...piles);
  let ans = r;
  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2);
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) {
      ans = mid;
      r = mid - 1;
    } else {
      l = mid + 1;
    }
  }
  return ans;
}

module.exports = { minEatingSpeed };
