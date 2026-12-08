/**
 * 50. Diameter of Binary Tree (Easy)
 */
function diameterOfBinaryTree(root) {
  let diameter = 0;
  const depth = (node) => {
    if (!node) return 0;
    const l = depth(node.left);
    const r = depth(node.right);
    diameter = Math.max(diameter, l + r);
    return 1 + Math.max(l, r);
  };
  depth(root);
  return diameter;
}

module.exports = { diameterOfBinaryTree };
