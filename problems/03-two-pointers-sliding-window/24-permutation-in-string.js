/**
 * 24. Permutation in String (Medium)
 */
function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const need = new Array(26).fill(0);
  const win = new Array(26).fill(0);
  const aCode = 'a'.charCodeAt(0);
  for (let i = 0; i < s1.length; i++) {
    need[s1.charCodeAt(i) - aCode]++;
    win[s2.charCodeAt(i) - aCode]++;
  }
  const matches = () => need.every((v, idx) => v === win[idx]);
  if (matches()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    win[s2.charCodeAt(i) - aCode]++;
    win[s2.charCodeAt(i - s1.length) - aCode]--;
    if (matches()) return true;
  }
  return false;
}

module.exports = { checkInclusion };
