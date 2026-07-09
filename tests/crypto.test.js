// Test bölümü, script.js dosyasındaki kriptografi fonksiyonlarını test etmek için kullanılır.
const assert = require('assert');
const { encodeBase64, decodeBase64, caesarEngine, reverseText, binaryEncode, binaryDecode, morseEncode, morseDecode } = require('../script.js');

function runTests() {
  assert.strictEqual(encodeBase64('merhaba'), 'bWVyaGFiYQ==');
  assert.strictEqual(decodeBase64('bWVyaGFiYQ=='), 'merhaba');

  assert.strictEqual(caesarEngine('abc', 3), 'def');
  assert.strictEqual(caesarEngine('def', -3), 'abc');

  assert.strictEqual(reverseText('abc'), 'cba');

  assert.strictEqual(binaryEncode('A'), '01000001');
  assert.strictEqual(binaryDecode('01000001'), 'A');

  assert.strictEqual(morseEncode('SOS'), '... --- ...');
  assert.strictEqual(morseDecode('... --- ...'), 'SOS');

  console.log('All crypto tests passed.');
}

runTests();
