/**
 * Common String operations and utilities in JavaScript.
 */
class StringUtils {
  static reverse(str) {
    return str.split('').reverse().join('');
  }

  static isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
      if (str[left] !== str[right]) return false;
      left++;
      right--;
    }
    return true;
  }

  static charFrequency(str) {
    const freq = {};
    for (const ch of str) {
      freq[ch] = (freq[ch] || 0) + 1;
    }
    return freq;
  }

  static isAnagram(a, b) {
    if (a.length !== b.length) return false;
    const freq = this.charFrequency(a);
    for (const ch of b) {
      if (!freq[ch]) return false;
      freq[ch]--;
    }
    return true;
  }
}

module.exports = { StringUtils };
