/**
 * Top K Elements pattern: returns k largest elements.
 */
function topKElements(nums, k) {
  return [...nums].sort((a, b) => b - a).slice(0, k);
}

module.exports = { topKElements };
