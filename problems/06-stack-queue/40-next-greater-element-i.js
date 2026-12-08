/**
 * 40. Next Greater Element I (Easy)
 */
function nextGreaterElement(nums1, nums2) {
  const nextMap = new Map();
  const stack = [];
  for (const num of nums2) {
    while (stack.length > 0 && stack[stack.length - 1] < num) {
      nextMap.set(stack.pop(), num);
    }
    stack.push(num);
  }
  return nums1.map((n) => nextMap.get(n) ?? -1);
}

module.exports = { nextGreaterElement };
