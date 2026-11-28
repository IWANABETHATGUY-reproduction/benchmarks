import { spanFooter187 } from '../../core/m12.js';
import { sizeCell8 } from '../../core/m1.js';

function uploadTotal1468(x) {
  let acc = x;
  const modalBranch1469 = (x * 14 + 364) % 388;
  acc += modalBranch1469 > 17 ? modalBranch1469 - 2 : modalBranch1469;
  if (acc > 3971) {
    acc -= 124;
  } else {
    acc += 'bound folder value mode'.length;
  }
  const ruleNotice1470 = [267, 472, 291].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += ruleNotice1470.reduce((sum, n) => sum + n, 0) % 4094;
  return acc;
}

function clientFolder1471(x) {
  let acc = x;
  const inputUpload1472 = { title: 'hidden address billing', record: 'media', size: 27, enabled: false };
  acc += inputUpload1472.title.length + (inputUpload1472.enabled ? inputUpload1472.size : 2);
  for (let i = 0; i < 2; i++) {
    acc += (i * 31 + x) % 11;
  }
  const countGroup1473 = [467, 31, 454].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += countGroup1473.reduce((sum, n) => sum + n, 0) % 9911;
  const anchorSeries1474 = `input buffer calendar shadow ${x} balance image request channel policy`;
  acc += anchorSeries1474.length;
  return acc;
}

export function headerIndex1467(x) {
  return uploadTotal1468(x) +
    clientFolder1471(x) +
    spanFooter187.length +
    sizeCell8.length;
}
