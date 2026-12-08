class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

/**
 * Binary Tree with level-order insertion and standard traversals.
 */
class BinaryTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new TreeNode(value);
    if (!this.root) {
      this.root = node;
      return this;
    }
    const queue = [this.root];
    while (queue.length > 0) {
      const curr = queue.shift();
      if (!curr.left) {
        curr.left = node;
        return this;
      }
      queue.push(curr.left);
      if (!curr.right) {
        curr.right = node;
        return this;
      }
      queue.push(curr.right);
    }
    return this;
  }

  inorder(node = this.root, result = []) {
    if (!node) return result;
    this.inorder(node.left, result);
    result.push(node.value);
    this.inorder(node.right, result);
    return result;
  }

  preorder(node = this.root, result = []) {
    if (!node) return result;
    result.push(node.value);
    this.preorder(node.left, result);
    this.preorder(node.right, result);
    return result;
  }

  postorder(node = this.root, result = []) {
    if (!node) return result;
    this.postorder(node.left, result);
    this.postorder(node.right, result);
    result.push(node.value);
    return result;
  }
}

module.exports = { BinaryTree, TreeNode };
