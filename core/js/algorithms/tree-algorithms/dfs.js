/**
 * Depth-First Search (DFS) on a Binary Tree.
 */
function treeDFS(root, res = []) {
  if (!root) return res;
  res.push(root.value);
  treeDFS(root.left, res);
  treeDFS(root.right, res);
  return res;
}

module.exports = { treeDFS };
