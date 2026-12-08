/**
 * BST Operations: search, insert, and delete.
 */
function bstSearch(root, target) {
  let curr = root;
  while (curr) {
    if (curr.value === target) return curr;
    curr = target < curr.value ? curr.left : curr.right;
  }
  return null;
}

function bstInsert(root, value, NodeClass) {
  if (!root) return new NodeClass(value);
  if (value < root.value) root.left = bstInsert(root.left, value, NodeClass);
  else if (value > root.value) root.right = bstInsert(root.right, value, NodeClass);
  return root;
}

function bstDelete(root, value) {
  if (!root) return null;
  if (value < root.value) {
    root.left = bstDelete(root.left, value);
  } else if (value > root.value) {
    root.right = bstDelete(root.right, value);
  } else {
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let minNode = root.right;
    while (minNode.left) minNode = minNode.left;
    root.value = minNode.value;
    root.right = bstDelete(root.right, minNode.value);
  }
  return root;
}

module.exports = { bstSearch, bstInsert, bstDelete };
