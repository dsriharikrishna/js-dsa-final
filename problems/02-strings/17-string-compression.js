/**
 * 17. String Compression (Medium) - in-place on char array, returns new length.
 */
function compress(chars) {
  let write = 0;
  let read = 0;
  while (read < chars.length) {
    const ch = chars[read];
    let count = 0;
    while (read < chars.length && chars[read] === ch) {
      read++;
      count++;
    }
    chars[write++] = ch;
    if (count > 1) {
      for (const digit of String(count)) chars[write++] = digit;
    }
  }
  return write;
}

module.exports = { compress };
