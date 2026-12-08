/**
 * Interval Scheduling: minimum intervals to remove to make the rest non-overlapping.
 */
function eraseOverlapIntervals(intervals) {
  if (intervals.length === 0) return 0;
  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);
  let removals = 0;
  let prevEnd = sorted[0][1];
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i][0] < prevEnd) removals++;
    else prevEnd = sorted[i][1];
  }
  return removals;
}

module.exports = { eraseOverlapIntervals };
