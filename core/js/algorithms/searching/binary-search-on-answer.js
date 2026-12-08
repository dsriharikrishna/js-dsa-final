/**
 * Binary Search on Answer: finds the minimum value in [low, high] satisfying predicate(mid).
 */
function binarySearchOnAnswer(low, high, predicate) {
  let ans = -1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (predicate(mid)) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return ans;
}

module.exports = { binarySearchOnAnswer };
