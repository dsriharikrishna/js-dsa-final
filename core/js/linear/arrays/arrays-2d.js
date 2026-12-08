/**
 * 2D Array (Matrix) operations and helper class in JavaScript.
 */
class Array2D {
  constructor(rows = 0, cols = 0, defaultValue = 0) {
    this.rows = rows;
    this.cols = cols;
    this.data = Array.from({ length: rows }, () => Array(cols).fill(defaultValue));
  }

  static fromMatrix(matrix) {
    const rows = matrix.length;
    const cols = rows > 0 ? matrix[0].length : 0;
    const arr = new Array2D(rows, cols);
    arr.data = matrix.map((row) => [...row]);
    return arr;
  }

  get(row, col) {
    if (!this.inBounds(row, col)) return undefined;
    return this.data[row][col];
  }

  set(row, col, value) {
    if (!this.inBounds(row, col)) return false;
    this.data[row][col] = value;
    return true;
  }

  inBounds(row, col) {
    return row >= 0 && row < this.rows && col >= 0 && col < this.cols;
  }

  transpose() {
    const result = new Array2D(this.cols, this.rows);
    for (let r = 0; r < this.rows; r++) {
      for (let c = 0; c < this.cols; c++) {
        result.data[c][r] = this.data[r][c];
      }
    }
    return result;
  }

  toArray() {
    return this.data.map((row) => [...row]);
  }
}

module.exports = { Array2D };
