class NaryNode {
  constructor(value) {
    this.value = value;
    this.children = [];
  }

  addChild(node) {
    this.children.push(node);
    return this;
  }
}

/**
 * N-ary Tree implementation with DFS and BFS traversals.
 */
class NaryTree {
  constructor(rootValue = null) {
    this.root = rootValue !== null ? new NaryNode(rootValue) : null;
  }

  bfs() {
    if (!this.root) return [];
    const result = [];
    const queue = [this.root];
    while (queue.length > 0) {
      const curr = queue.shift();
      result.push(curr.value);
      for (const child of curr.children) {
        queue.push(child);
      }
    }
    return result;
  }

  dfs(node = this.root, result = []) {
    if (!node) return result;
    result.push(node.value);
    for (const child of node.children) {
      this.dfs(child, result);
    }
    return result;
  }
}

module.exports = { NaryTree, NaryNode };
