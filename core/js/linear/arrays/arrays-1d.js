/**
 * 1D Array operations and helper class in JavaScript.
 */
class Array1D {
  constructor(initial = []) {
    this.data = [...initial];
  }

  size() {
    return this.data.length;
  }

  get(index) {
    if (index < 0 || index >= this.data.length) return undefined;
    return this.data[index];
  }

  set(index, value) {
    if (index < 0 || index >= this.data.length) return false;
    this.data[index] = value;
    return true;
  }

  insertAt(index, value) {
    if (index < 0 || index > this.data.length) return false;
    this.data.splice(index, 0, value);
    return true;
  }

  removeAt(index) {
    if (index < 0 || index >= this.data.length) return undefined;
    return this.data.splice(index, 1)[0];
  }

  indexOf(value) {
    return this.data.indexOf(value);
  }

  reverse() {
    this.data.reverse();
    return this.data;
  }

  toArray() {
    return [...this.data];
  }
}

module.exports = { Array1D };
