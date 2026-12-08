/**
 * Generate all subsets (Power Set) using backtracking.
 */
function subsets(nums) {
  const result = [];
  const backtrack = (index, curr) => {
    result.push([...curr]);
    for (let i = index; i < nums.length; i++) {
      curr.push(nums[i]);
      backtrack(i + 1, curr);
      curr.pop();
    }
  };
  backtrack(0, []);
  return result;
}

module.exports = { subsets };
