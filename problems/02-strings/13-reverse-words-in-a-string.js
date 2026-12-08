/**
 * 13. Reverse Words in a String (Medium)
 */
function reverseWords(s) {
  return s.trim().split(/\s+/).reverse().join(' ');
}

module.exports = { reverseWords };
