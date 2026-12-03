// language: Node ESM · file: scripts/decode-qris.mjs · runtime: Node 20+
// *One-off: ambil payload EMVCo (base64 TLV) dari QR statis public/qris.png.
// *Jalankan: node scripts/decode-qris.mjs - hasil ditempel ke lib/treat.ts (QRIS_BASE_PAYLOAD).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';

const here = dirname(fileURLToPath(import.meta.url));
const png = PNG.sync.read(readFileSync(join(here, '..', 'public', 'qris.png')));
const result = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);

if (!result) {
  console.error('QR tidak terbaca');
  process.exit(1);
}
console.log('---PAYLOAD---');
console.log(result.data);
console.log('---END---');

// Inspeksi field utama
const b64 = result.data;
const tlv = Buffer.from(b64, 'base64').toString('latin1');
const fields = [];
for (let i = 0; i + 4 <= tlv.length; ) {
  const tag = tlv.slice(i, i + 2);
  const len = parseInt(tlv.slice(i + 2, i + 4), 10);
  const value = tlv.slice(i + 4, i + 4 + len);
  fields.push({ tag, value: value.length > 60 ? value.slice(0, 60) + '…' : value });
  i += 4 + len;
}
console.log('---FIELDS---');
console.log(fields.map((f) => `${f.tag} = ${f.value}`).join('\n'));