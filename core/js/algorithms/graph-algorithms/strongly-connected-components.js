/**
 * Strongly Connected Components (Kosaraju's Algorithm).
 */
function kosarajuSCC(adj) {
  const visited = new Set();
  const stack = [];

  const dfs1 = (u) => {
    visited.add(u);
    for (const v of adj.get(u) || []) {
      if (!visited.has(v)) dfs1(v);
    }
    stack.push(u);
  };

  for (const u of adj.keys()) {
    if (!visited.has(u)) dfs1(u);
  }

  const rev = new Map();
  for (const u of adj.keys()) rev.set(u, []);
  for (const [u, neighbors] of adj.entries()) {
    for (const v of neighbors) rev.get(v).push(u);
  }

  visited.clear();
  const sccs = [];
  const dfs2 = (u, comp) => {
    visited.add(u);
    comp.push(u);
    for (const v of rev.get(u) || []) {
      if (!visited.has(v)) dfs2(v, comp);
    }
  };

  while (stack.length > 0) {
    const u = stack.pop();
    if (!visited.has(u)) {
      const comp = [];
      dfs2(u, comp);
      sccs.push(comp);
    }
  }
  return sccs;
}

module.exports = { kosarajuSCC };
