/**
 * N-Queens problem using backtracking.
 */
function solveNQueens(n) {
  const solutions = [];
  const board = Array.from({ length: n }, () => '.'.repeat(n).split(''));
  const cols = new Set();
  const diag1 = new Set();
  const diag2 = new Set();

  const backtrack = (r) => {
    if (r === n) {
      solutions.push(board.map((row) => row.join('')));
      return;
    }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;
      cols.add(c);
      diag1.add(r - c);
      diag2.add(r + c);
      board[r][c] = 'Q';
      backtrack(r + 1);
      board[r][c] = '.';
      cols.delete(c);
      diag1.delete(r - c);
      diag2.delete(r + c);
    }
  };

  backtrack(0);
  return solutions;
}

module.exports = { solveNQueens };
