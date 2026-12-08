/**
 * Binary Search on Answer pattern.
 */
function binarySearchOnAnswer(low, high, isValid) {
  let ans = -1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (isValid(mid)) {
      ans = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return ans;
}

module.exports = { binarySearchOnAnswer };
