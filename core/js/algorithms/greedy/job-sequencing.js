/**
 * Job Sequencing with Deadlines: maximizes total profit.
 */
function jobSequencing(jobs) {
  const sorted = [...jobs].sort((a, b) => b.profit - a.profit);
  const maxDeadline = sorted.reduce((max, j) => Math.max(max, j.deadline), 0);
  const slots = new Array(maxDeadline + 1).fill(null);
  let totalProfit = 0;

  for (const job of sorted) {
    for (let t = job.deadline; t > 0; t--) {
      if (!slots[t]) {
        slots[t] = job.id;
        totalProfit += job.profit;
        break;
      }
    }
  }
  return { totalProfit, schedule: slots.slice(1).filter(Boolean) };
}

module.exports = { jobSequencing };
