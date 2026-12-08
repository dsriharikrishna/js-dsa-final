/**
 * 6. Majority Element (Easy) - Boyer-Moore Voting Algorithm.
 */
function majorityElement(nums) {
  let candidate = null;
  let count = 0;
  for (const num of nums) {
    if (count === 0) candidate = num;
    count += num === candidate ? 1 : -1;
  }
  return candidate;
}

module.exports = { majorityElement };
