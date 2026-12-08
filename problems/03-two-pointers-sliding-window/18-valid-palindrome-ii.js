/**
 * 18. Valid Palindrome II (Easy)
 */
function validPalindrome(s) {
  const isPal = (l, r) => {
    while (l < r) {
      if (s[l++] !== s[r--]) return false;
    }
    return true;
  };
  let l = 0;
  let r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) return isPal(l + 1, r) || isPal(l, r - 1);
    l++;
    r--;
  }
  return true;
}

module.exports = { validPalindrome };
