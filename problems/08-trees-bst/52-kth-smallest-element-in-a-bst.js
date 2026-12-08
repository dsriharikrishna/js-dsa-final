/**
 * 52. Kth Smallest Element in a BST (Medium)
 */
function kthSmallest(root, k) {
  const stack = [];
  let curr = root;
  while (curr || stack.length > 0) {
    while (curr) {
      stack.push(curr);
      curr = curr.left;
    }
    curr = stack.pop();
    k--;
    if (k === 0) return curr.val;
    curr = curr.right;
  }
  return -1;
}

module.exports = { kthSmallest };
