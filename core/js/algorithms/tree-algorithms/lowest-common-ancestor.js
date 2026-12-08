/**
 * Lowest Common Ancestor (LCA) in a Binary Tree.
 */
function lowestCommonAncestor(root, p, q) {
  if (!root || root.value === p || root.value === q) return root;
  const left = lowestCommonAncestor(root.left, p, q);
  const right = lowestCommonAncestor(root.right, p, q);
  if (left && right) return root;
  return left || right;
}

module.exports = { lowestCommonAncestor };
