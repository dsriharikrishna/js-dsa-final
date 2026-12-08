/**
 * 51. Lowest Common Ancestor of BST (Medium)
 */
function lowestCommonAncestor(root, p, q) {
  let curr = root;
  while (curr) {
    if (p.val < curr.val && q.val < curr.val) curr = curr.left;
    else if (p.val > curr.val && q.val > curr.val) curr = curr.right;
    else return curr;
  }
  return null;
}

module.exports = { lowestCommonAncestor };
