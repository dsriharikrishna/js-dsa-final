/**
 * 55. Clone Graph (Medium)
 */
function cloneGraph(node) {
  if (!node) return null;
  const map = new Map();
  const dfs = (curr) => {
    if (map.has(curr)) return map.get(curr);
    const copy = { val: curr.val, neighbors: [] };
    map.set(curr, copy);
    for (const next of curr.neighbors) copy.neighbors.push(dfs(next));
    return copy;
  };
  return dfs(node);
}

module.exports = { cloneGraph };
