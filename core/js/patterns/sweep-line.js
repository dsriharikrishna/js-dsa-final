/**
 * Sweep Line pattern: maximum overlapping intervals.
 */
function maxOverlappingIntervals(intervals) {
  const events = [];
  for (const [start, end] of intervals) {
    events.push([start, 1]);
    events.push([end, -1]);
  }
  events.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]));
  let curr = 0;
  let maxOverlap = 0;
  for (const [, delta] of events) {
    curr += delta;
    maxOverlap = Math.max(maxOverlap, curr);
  }
  return maxOverlap;
}

module.exports = { maxOverlappingIntervals };
