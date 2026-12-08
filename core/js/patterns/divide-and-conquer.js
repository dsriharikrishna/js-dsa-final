/**
 * Divide and Conquer pattern: fast exponentiation (a^b).
 */
function power(base, exp) {
  if (exp === 0) return 1;
  const half = power(base, Math.floor(exp / 2));
  return exp % 2 === 0 ? half * half : base * half * half;
}

module.exports = { power };
