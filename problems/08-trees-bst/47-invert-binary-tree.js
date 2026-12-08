/**
 * 47. Invert Binary Tree (Easy)
 */
function invertTree(root) {
  if (!root) return null;
  [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];
  return root;
}

module.exports = { invertTree };
