/**
 * Directed Graph using adjacency list.
 */
class DirectedGraph {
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

  neighbors(v) {
    return this.adj.get(v) || [];
  }
}

module.exports = { DirectedGraph };
