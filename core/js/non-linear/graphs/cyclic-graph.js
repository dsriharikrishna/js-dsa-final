/**
 * Cyclic Graph helper with cycle detection (directed).
 */
class CyclicGraph {
  constructor() {
    this.adj = new Map();
  }

  addVertex(v) {
    if (!this.adj.has(v)) this.adj.set(v, []);
    return this;
  }

  addEdge(u, v) {
    this.addVertex(u);
    this.addVertex(v);
    this.adj.get(u).push(v);
    return this;
  }

  hasCycle() {
    const state = new Map(); // 0 = unvisited, 1 = visiting, 2 = visited
    const dfs = (u) => {
      state.set(u, 1);
      for (const v of this.adj.get(u) || []) {
        if (state.get(v) === 1) return true;
        if (!state.get(v) && dfs(v)) return true;
      }
      state.set(u, 2);
      return false;
    };

    for (const v of this.adj.keys()) {
      if (!state.get(v) && dfs(v)) return true;
    }
    return false;
  }
}

module.exports = { CyclicGraph };
