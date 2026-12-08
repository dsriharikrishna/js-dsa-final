/**
 * Counting Sort for non-negative integers: O(n + k) time.
 */
function countingSort(arr) {
  if (arr.length === 0) return [];
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);
  for (const num of arr) count[num]++;
  const res = [];
  for (let i = 0; i <= max; i++) {
    while (count[i]-- > 0) res.push(i);
  }
  return res;
}

module.exports = { countingSort };
