/**
 * 2. Contains Duplicate (Easy)
 */
function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}

module.exports = { containsDuplicate };
