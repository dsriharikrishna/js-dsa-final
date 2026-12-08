/**
 * Huffman Coding: builds prefix-free binary codes for characters.
 */
function huffmanCoding(freqMap) {
  const nodes = Object.entries(freqMap).map(([char, freq]) => ({
    char,
    freq,
    left: null,
    right: null,
  }));

  while (nodes.length > 1) {
    nodes.sort((a, b) => a.freq - b.freq);
    const left = nodes.shift();
    const right = nodes.shift();
    nodes.push({ char: null, freq: left.freq + right.freq, left, right });
  }

  const codes = {};
  const buildCodes = (node, prefix) => {
    if (!node) return;
    if (node.char !== null) {
      codes[node.char] = prefix || '0';
      return;
    }
    buildCodes(node.left, prefix + '0');
    buildCodes(node.right, prefix + '1');
  };
  buildCodes(nodes[0], '');
  return codes;
}

module.exports = { huffmanCoding };
