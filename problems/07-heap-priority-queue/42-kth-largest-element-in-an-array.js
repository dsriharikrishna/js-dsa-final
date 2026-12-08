/**
 * 42. Kth Largest Element in an Array (Medium)
 */
function findKthLargest(nums, k) {
  return [...nums].sort((a, b) => b - a)[k - 1];
}

module.exports = { findKthLargest };
