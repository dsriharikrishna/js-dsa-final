/**
 * Weighted Graph using adjacency list of { node, weight } edges.
 */
class WeightedGraph {
  constructor(directed = false) {
    this.directed = directed;
    this.adj = new Map();
  }

  addVertex(v) {
    if (!this.adj.has(v)) this.adj.set(v, []);
    return this;
  }

  addEdge(u, v, weight = 1) {
    this.addVertex(u);
    this.addVertex(v);
    this.adj.get(u).push({ node: v, weight });
    if (!this.directed) {
      this.adj.get(v).push({ node: u, weight });
    }
    return this;
  }

  neighbors(v) {
    return this.adj.get(v) || [];
  }
}

module.exports = { WeightedGraph };
