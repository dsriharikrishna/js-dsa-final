/**
 * Fractional Knapsack: maximizes value for a given weight capacity.
 */
function fractionalKnapsack(capacity, items) {
  const sorted = [...items].sort((a, b) => b.value / b.weight - a.value / a.weight);
  let totalValue = 0;
  let remaining = capacity;

  for (const item of sorted) {
    if (remaining === 0) break;
    if (item.weight <= remaining) {
      totalValue += item.value;
      remaining -= item.weight;
    } else {
      totalValue += (item.value / item.weight) * remaining;
      remaining = 0;
    }
  }
  return totalValue;
}

module.exports = { fractionalKnapsack };
