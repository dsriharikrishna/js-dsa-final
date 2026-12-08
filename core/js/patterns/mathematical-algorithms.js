/**
 * Mathematical Algorithms: GCD (Euclidean) and Sieve of Eratosthenes.
 */
function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

function sievePrimes(n) {
  const isPrime = new Array(n + 1).fill(true);
  isPrime[0] = isPrime[1] = false;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) {
      for (let j = i * i; j <= n; j += i) isPrime[j] = false;
    }
  }
  return isPrime.reduce((primes, ok, num) => (ok ? [...primes, num] : primes), []);
}

module.exports = { gcd, sievePrimes };
