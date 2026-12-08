/**
 * 45. K Closest Points to Origin (Medium)
 */
function kClosest(points, k) {
  return [...points]
    .sort((a, b) => a[0] * a[0] + a[1] * a[1] - (b[0] * b[0] + b[1] * b[1]))
    .slice(0, k);
}

module.exports = { kClosest };
