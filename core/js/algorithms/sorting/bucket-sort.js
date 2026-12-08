/**
 * Bucket Sort: distributes elements into buckets and sorts each bucket.
 */
function bucketSort(arr, bucketCount = 5) {
  if (arr.length <= 1) return [...arr];
  const min = Math.min(...arr);
  const max = Math.max(...arr);
  if (min === max) return [...arr];

  const buckets = Array.from({ length: bucketCount }, () => []);
  const range = (max - min) / bucketCount;
  for (const num of arr) {
    const idx = Math.min(bucketCount - 1, Math.floor((num - min) / range));
    buckets[idx].push(num);
  }
  return buckets.flatMap((b) => b.sort((x, y) => x - y));
}

module.exports = { bucketSort };
