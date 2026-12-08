/**
 * Generate all combinations of k numbers from 1..n.
 */
function combinations(n, k) {
  const result = [];
  const backtrack = (start, curr) => {
    if (curr.length === k) {
      result.push([...curr]);
      return;
    }
    for (let i = start; i <= n; i++) {
      curr.push(i);
      backtrack(i + 1, curr);
      curr.pop();
    }
  };
  backtrack(1, []);
  return result;
}

module.exports = { combinations };
