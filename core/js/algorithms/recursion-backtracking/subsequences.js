/**
 * Generate all subsequences of a string.
 */
function subsequences(str) {
  const result = [];
  const backtrack = (index, curr) => {
    if (index === str.length) {
      result.push(curr);
      return;
    }
    backtrack(index + 1, curr + str[index]);
    backtrack(index + 1, curr);
  };
  backtrack(0, '');
  return result;
}

module.exports = { subsequences };
