/**
 * Breadth-First Search (BFS) on a Binary Tree.
 */
function treeBFS(root) {
  if (!root) return [];
  const res = [];
  const queue = [root];
  while (queue.length > 0) {
    const node = queue.shift();
    res.push(node.value);
    if (node.left) queue.push(node.left);
    if (node.right) queue.push(node.right);
  }
  return res;
}

module.exports = { treeBFS };
