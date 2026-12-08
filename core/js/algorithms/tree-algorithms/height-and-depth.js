/**
 * Height and Depth of a Binary Tree.
 */
function treeHeight(root) {
  if (!root) return 0;
  return 1 + Math.max(treeHeight(root.left), treeHeight(root.right));
}

function nodeDepth(root, target, depth = 0) {
  if (!root) return -1;
  if (root.value === target) return depth;
  const left = nodeDepth(root.left, target, depth + 1);
  if (left !== -1) return left;
  return nodeDepth(root.right, target, depth + 1);
}

module.exports = { treeHeight, nodeDepth };
