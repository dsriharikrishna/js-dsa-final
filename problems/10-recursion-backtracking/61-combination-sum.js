/**
 * 61. Combination Sum (Medium)
 */
function combinationSum(candidates, target) {
  const res = [];
  const dfs = (idx, rem, curr) => {
    if (rem === 0) {
      res.push([...curr]);
      return;
    }
    if (rem < 0) return;
    for (let i = idx; i < candidates.length; i++) {
      curr.push(candidates[i]);
      dfs(i, rem - candidates[i], curr);
      curr.pop();
    }
  };
  dfs(0, target, []);
  return res;
}

module.exports = { combinationSum };
