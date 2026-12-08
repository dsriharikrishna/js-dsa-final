/**
 * Frequency Counter pattern.
 */
function frequencyCounter(arr) {
  const freq = new Map();
  for (const item of arr) {
    freq.set(item, (freq.get(item) || 0) + 1);
  }
  return freq;
}

module.exports = { frequencyCounter };
