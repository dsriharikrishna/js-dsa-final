/**
 * Bit Manipulation pattern: count set bits (Brian Kernighan's algorithm).
 */
function countSetBits(n) {
  let count = 0;
  while (n > 0) {
    n &= n - 1;
    count++;
  }
  return count;
}

module.exports = { countSetBits };
