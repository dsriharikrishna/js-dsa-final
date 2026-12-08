/**
 * Cycle Detection in a Directed Graph using 3-color DFS.
 */
function hasDirectedCycle(adj) {
  const state = new Map(); // 0 = unvisited, 1 = visiting, 2 = visited
  const dfs = (u) => {
    state.set(u, 1);
    for (const v of adj.get(u) || []) {
      if (state.get(v) === 1) return true;
      if (!state.get(v) && dfs(v)) return true;
    }
    state.set(u, 2);
    return false;
  };
  for (const u of adj.keys()) {
    if (!state.get(u) && dfs(u)) return true;
  }
  return false;
}

module.exports = { hasDirectedCycle };
