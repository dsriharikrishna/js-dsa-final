/**
 * Tail Recursion example (Factorial with accumulator).
 */
function factorialTail(n, acc = 1) {
  if (n <= 1) return acc;
  return factorialTail(n - 1, n * acc);
}

module.exports = { factorialTail };
