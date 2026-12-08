/**
 * Undirected Graph using adjacency list.
 */
class UndirectedGraph {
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
    this.adj.get(v).push(u);
    return this;
  }

  neighbors(v) {
    return this.adj.get(v) || [];
  }
}

module.exports = { UndirectedGraph };
