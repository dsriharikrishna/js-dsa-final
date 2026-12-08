/**
 * Minimum Platforms required at a railway station.
 */
function minimumPlatforms(arrivals, departures) {
  const arr = [...arrivals].sort((a, b) => a - b);
  const dep = [...departures].sort((a, b) => a - b);
  let i = 0;
  let j = 0;
  let platforms = 0;
  let maxPlatforms = 0;

  while (i < arr.length && j < dep.length) {
    if (arr[i] <= dep[j]) {
      platforms++;
      maxPlatforms = Math.max(maxPlatforms, platforms);
      i++;
    } else {
      platforms--;
      j++;
    }
  }
  return maxPlatforms;
}

module.exports = { minimumPlatforms };
