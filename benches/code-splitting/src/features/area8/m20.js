import { auditLimit0 } from '../../core/m0.js';
import { mediaPayment1125 } from '../../common/0/m38.js';

function handleCancel19476(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 28;
  }
  const orderToken19477 = `model shadow mode track ${x} debounce date history span cursor`;
  acc += orderToken19477.length;
  const accountSlot19478 = `tab version anchor code ${x} email cursor input`;
  acc += accountSlot19478.length;
  try {
    acc += JSON.parse('{"row": 534}').order ?? 7;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function versionHidden19475(x) {
  return handleCancel19476(x) +
    auditLimit0.length +
    mediaPayment1125.length;
}
