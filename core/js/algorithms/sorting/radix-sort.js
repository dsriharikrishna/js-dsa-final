/**
 * Radix Sort (LSD) for non-negative integers: O(d * (n + 10)) time.
 */
function radixSort(arr) {
  if (arr.length === 0) return [];
  let a = [...arr];
  const max = Math.max(...a);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (const num of a) {
      buckets[Math.floor(num / exp) % 10].push(num);
    }
    a = buckets.flat();
  }
  return a;
}

module.exports = { radixSort };
