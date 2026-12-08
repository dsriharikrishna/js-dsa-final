/**
 * Directed Acyclic Graph (DAG) with topological sort (Kahn's algorithm).
 */
class AcyclicGraph {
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

  topologicalSort() {
    const inDegree = new Map();
    for (const u of this.adj.keys()) inDegree.set(u, 0);
    for (const neighbors of this.adj.values()) {
      for (const v of neighbors) {
        inDegree.set(v, (inDegree.get(v) || 0) + 1);
      }
    }

    const queue = [];
    for (const [v, deg] of inDegree.entries()) {
      if (deg === 0) queue.push(v);
    }

    const order = [];
    while (queue.length > 0) {
      const u = queue.shift();
      order.push(u);
      for (const v of this.adj.get(u) || []) {
        inDegree.set(v, inDegree.get(v) - 1);
        if (inDegree.get(v) === 0) queue.push(v);
      }
    }
    return order.length === this.adj.size ? order : [];
  }
}

module.exports = { AcyclicGraph };
