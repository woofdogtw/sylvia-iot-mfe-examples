// Decode a hex string to UTF-8 text. Non-printable bytes are shown as '·'.
export function hexToText(hex) {
  if (!hex || hex.length % 2 !== 0) return hex
  const bytes = []
  for (let i = 0; i < hex.length; i += 2) {
    bytes.push(parseInt(hex.slice(i, i + 2), 16))
  }
  return bytes
    .map((b) => (b >= 0x20 && b < 0x7f) ? String.fromCharCode(b) : '·')
    .join('')
}

// Encode a UTF-8 string to a lowercase hex string.
export function textToHex(str) {
  return Array.from(new TextEncoder().encode(str))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}
