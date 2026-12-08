/**
 * 3. Best Time to Buy and Sell Stock (Easy)
 */
function maxProfit(prices) {
  let minPrice = Infinity;
  let best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}

module.exports = { maxProfit };
