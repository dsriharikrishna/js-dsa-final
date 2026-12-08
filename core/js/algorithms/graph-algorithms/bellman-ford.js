/**
 * Bellman-Ford Shortest Path Algorithm (handles negative weights).
 */
function bellmanFord(vertices, edges, start) {
  const dist = new Map();
  for (const v of vertices) dist.set(v, Infinity);
  dist.set(start, 0);

  for (let i = 0; i < vertices.length - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist.get(u) !== Infinity && dist.get(u) + w < dist.get(v)) {
        dist.set(v, dist.get(u) + w);
      }
    }
  }

  for (const [u, v, w] of edges) {
    if (dist.get(u) !== Infinity && dist.get(u) + w < dist.get(v)) {
      return null; // Negative cycle detected
    }
  }
  return dist;
}

module.exports = { bellmanFord };
