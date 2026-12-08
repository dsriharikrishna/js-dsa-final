/**
 * 27. Find Minimum in Rotated Sorted Array (Medium)
 */
function findMin(nums) {
  let l = 0;
  let r = nums.length - 1;
  while (l < r) {
    const mid = l + Math.floor((r - l) / 2);
    if (nums[mid] > nums[r]) l = mid + 1;
    else r = mid;
  }
  return nums[l];
}

module.exports = { findMin };
