/**
 * Tree Traversals: Inorder, Preorder, Postorder, and Level Order.
 */
function inorder(root, res = []) {
  if (!root) return res;
  inorder(root.left, res);
  res.push(root.value);
  inorder(root.right, res);
  return res;
}

function preorder(root, res = []) {
  if (!root) return res;
  res.push(root.value);
  preorder(root.left, res);
  preorder(root.right, res);
  return res;
}

function postorder(root, res = []) {
  if (!root) return res;
  postorder(root.left, res);
  postorder(root.right, res);
  res.push(root.value);
  return res;
}

function levelOrder(root) {
  if (!root) return [];
  const res = [];
  const queue = [root];
  while (queue.length > 0) {
    const levelSize = queue.length;
    const level = [];
    for (let i = 0; i < levelSize; i++) {
      const node = queue.shift();
      level.push(node.value);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    res.push(level);
  }
  return res;
}

module.exports = { inorder, preorder, postorder, levelOrder };
