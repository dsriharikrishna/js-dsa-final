/**
 * Diameter of a Binary Tree (longest path between any two nodes in edges).
 */
function diameterOfTree(root) {
  let diameter = 0;
  const height = (node) => {
    if (!node) return 0;
    const left = height(node.left);
    const right = height(node.right);
    diameter = Math.max(diameter, left + right);
    return 1 + Math.max(left, right);
  };
  height(root);
  return diameter;
}

module.exports = { diameterOfTree };
