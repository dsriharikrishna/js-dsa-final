/**
 * Floyd-Warshall All-Pairs Shortest Path Algorithm: O(V^3) time.
 */
function floydWarshall(matrix) {
  const n = matrix.length;
  const dist = matrix.map((row) => [...row]);
  for (let k = 0; k < n; k++) {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        if (dist[i][k] + dist[k][j] < dist[i][j]) {
          dist[i][j] = dist[i][k] + dist[k][j];
        }
      }
    }
  }
  return dist;
}

module.exports = { floydWarshall };
