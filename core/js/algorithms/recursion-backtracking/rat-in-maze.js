/**
 * Rat in a Maze: finds all paths from (0,0) to (n-1,n-1) in a binary grid.
 */
function ratInMaze(maze) {
  const n = maze.length;
  if (n === 0 || maze[0][0] === 0) return [];
  const paths = [];
  const visited = Array.from({ length: n }, () => new Array(n).fill(false));
  const dirs = [
    [1, 0, 'D'],
    [0, -1, 'L'],
    [0, 1, 'R'],
    [-1, 0, 'U'],
  ];

  const backtrack = (r, c, path) => {
    if (r === n - 1 && c === n - 1) {
      paths.push(path);
      return;
    }
    visited[r][c] = true;
    for (const [dr, dc, move] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < n && nc >= 0 && nc < n && maze[nr][nc] === 1 && !visited[nr][nc]) {
        backtrack(nr, nc, path + move);
      }
    }
    visited[r][c] = false;
  };

  backtrack(0, 0, '');
  return paths;
}

module.exports = { ratInMaze };
