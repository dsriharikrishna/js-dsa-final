/**
 * Depth-First Search (DFS) on a graph.
 */
function graphDFS(adj, start, visited = new Set(), order = []) {
  visited.add(start);
  order.push(start);
  for (const v of adj.get(start) || []) {
    if (!visited.has(v)) graphDFS(adj, v, visited, order);
  }
  return order;
}

module.exports = { graphDFS };
