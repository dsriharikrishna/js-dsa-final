/**
 * Topological Sorting using Kahn's Algorithm (BFS).
 */
function topologicalSort(adj) {
  const inDegree = new Map();
  for (const u of adj.keys()) inDegree.set(u, 0);
  for (const neighbors of adj.values()) {
    for (const v of neighbors) inDegree.set(v, (inDegree.get(v) || 0) + 1);
  }
  const queue = [];
  for (const [u, deg] of inDegree.entries()) {
    if (deg === 0) queue.push(u);
  }
  const order = [];
  while (queue.length > 0) {
    const u = queue.shift();
    order.push(u);
    for (const v of adj.get(u) || []) {
      inDegree.set(v, inDegree.get(v) - 1);
      if (inDegree.get(v) === 0) queue.push(v);
    }
  }
  return order.length === adj.size ? order : [];
}

module.exports = { topologicalSort };
