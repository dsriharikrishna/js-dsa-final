class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
  }
}

/**
 * Self-balancing AVL Tree implementation.
 */
class AVLTree {
  constructor() {
    this.root = null;
  }

  _height(node) {
    return node ? node.height : 0;
  }

  _balanceFactor(node) {
    return node ? this._height(node.left) - this._height(node.right) : 0;
  }

  _rotateRight(y) {
    const x = y.left;
    const t2 = x.right;
    x.right = y;
    y.left = t2;
    y.height = Math.max(this._height(y.left), this._height(y.right)) + 1;
    x.height = Math.max(this._height(x.left), this._height(x.right)) + 1;
    return x;
  }

  _rotateLeft(x) {
    const y = x.right;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    x.height = Math.max(this._height(x.left), this._height(x.right)) + 1;
    y.height = Math.max(this._height(y.left), this._height(y.right)) + 1;
    return y;
  }

  insert(value) {
    this.root = this._insert(this.root, value);
    return this;
  }

  _insert(node, value) {
    if (!node) return new AVLNode(value);
    if (value < node.value) node.left = this._insert(node.left, value);
    else if (value > node.value) node.right = this._insert(node.right, value);
    else return node;

    node.height = 1 + Math.max(this._height(node.left), this._height(node.right));
    const balance = this._balanceFactor(node);

    if (balance > 1 && value < node.left.value) return this._rotateRight(node);
    if (balance < -1 && value > node.right.value) return this._rotateLeft(node);
    if (balance > 1 && value > node.left.value) {
      node.left = this._rotateLeft(node.left);
      return this._rotateRight(node);
    }
    if (balance < -1 && value < node.right.value) {
      node.right = this._rotateRight(node.right);
      return this._rotateLeft(node);
    }
    return node;
  }
}

module.exports = { AVLTree, AVLNode };
