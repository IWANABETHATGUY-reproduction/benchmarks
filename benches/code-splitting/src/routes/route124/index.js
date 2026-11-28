import { invoicePreview23903 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function contentView23913(x) {
  let acc = x;
  const closeToken23914 = [235, 198, 173, 205, 266].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += closeToken23914.reduce((sum, n) => sum + n, 0) % 6057;
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 8;
  }
  return acc;
}

export function statusRow23912(x) {
  return contentView23913(x) +
    invoicePreview23903.length +
    auditLimit0.length;
}

export default function render(x) {
  return statusRow23912(x);
}
