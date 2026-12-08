/**
 * Activity Selection Problem: selects maximum non-overlapping activities.
 */
function activitySelection(activities) {
  const sorted = [...activities].sort((a, b) => a[1] - b[1]);
  const selected = [];
  let lastEnd = -Infinity;
  for (const act of sorted) {
    if (act[0] >= lastEnd) {
      selected.push(act);
      lastEnd = act[1];
    }
  }
  return selected;
}

module.exports = { activitySelection };
