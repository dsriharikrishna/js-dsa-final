/**
 * 59. Subsets (Medium)
 */
function subsets(nums) {
  const res = [];
  const dfs = (idx, curr) => {
    res.push([...curr]);
    for (let i = idx; i < nums.length; i++) {
      curr.push(nums[i]);
      dfs(i + 1, curr);
      curr.pop();
    }
  };
  dfs(0, []);
  return res;
}

module.exports = { subsets };
