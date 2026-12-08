/**
 * Meet in the Middle pattern: subset sum closest to target.
 */
function subsetSums(arr) {
  const sums = [0];
  for (const num of arr) {
    const len = sums.length;
    for (let i = 0; i < len; i++) sums.push(sums[i] + num);
  }
  return sums;
}

function closestSubsetSum(nums, target) {
  const mid = Math.floor(nums.length / 2);
  const leftSums = subsetSums(nums.slice(0, mid));
  const rightSums = subsetSums(nums.slice(mid)).sort((a, b) => a - b);

  let best = Infinity;
  for (const s of leftSums) {
    const rem = target - s;
    let l = 0;
    let r = rightSums.length - 1;
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      const total = s + rightSums[m];
      if (Math.abs(total - target) < Math.abs(best - target)) best = total;
      if (rightSums[m] < rem) l = m + 1;
      else r = m - 1;
    }
  }
  return best;
}

module.exports = { closestSubsetSum };
