/**
 * Prim's Minimum Spanning Tree (MST) Algorithm.
 */
function primMST(adj, start) {
  const visited = new Set([start]);
  const mst = [];
  const edges = [];
  for (const { node, weight } of adj.get(start) || []) {
    edges.push([weight, start, node]);
  }

  while (edges.length > 0) {
    edges.sort((a, b) => a[0] - b[0]);
    const [weight, u, v] = edges.shift();
    if (visited.has(v)) continue;
    visited.add(v);
    mst.push([u, v, weight]);
    for (const next of adj.get(v) || []) {
      if (!visited.has(next.node)) {
        edges.push([next.weight, v, next.node]);
      }
    }
  }
  return mst;
}

module.exports = { primMST };
