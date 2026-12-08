const { UnionFind } = require('./union-find');

/**
 * Kruskal's Minimum Spanning Tree (MST) Algorithm.
 */
function kruskalMST(n, edges) {
  const sorted = [...edges].sort((a, b) => a[2] - b[2]);
  const uf = new UnionFind(n);
  const mst = [];
  for (const [u, v, w] of sorted) {
    if (uf.union(u, v)) mst.push([u, v, w]);
  }
  return mst;
}

module.exports = { kruskalMST };
