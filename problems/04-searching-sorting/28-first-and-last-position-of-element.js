/**
 * 28. First and Last Position of Element in Sorted Array (Medium)
 */
function searchRange(nums, target) {
  const findBound = (isFirst) => {
    let l = 0;
    let r = nums.length - 1;
    let ans = -1;
    while (l <= r) {
      const mid = l + Math.floor((r - l) / 2);
      if (nums[mid] === target) {
        ans = mid;
        if (isFirst) r = mid - 1;
        else l = mid + 1;
      } else if (nums[mid] < target) l = mid + 1;
      else r = mid - 1;
    }
    return ans;
  };
  return [findBound(true), findBound(false)];
}

module.exports = { searchRange };
