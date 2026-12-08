/**
 * Dijkstra's Shortest Path Algorithm for non-negative edge weights.
 */
function dijkstra(adj, start) {
  const dist = new Map();
  for (const u of adj.keys()) dist.set(u, Infinity);
  dist.set(start, 0);

  const pq = [[0, start]];
  while (pq.length > 0) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist.get(u)) continue;

    for (const { node: v, weight } of adj.get(u) || []) {
      if (d + weight < dist.get(v)) {
        dist.set(v, d + weight);
        pq.push([d + weight, v]);
      }
    }
  }
  return dist;
}

module.exports = { dijkstra };
