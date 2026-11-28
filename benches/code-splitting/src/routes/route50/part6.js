import { buttonConfig12381 } from '../../features/area4/m1.js';
import { trendPosition12447 } from '../../features/area4/m5.js';
import { tagSetting12518 } from '../../features/area4/m9.js';
import { settingFrame12582 } from '../../features/area4/m12.js';
import { contentUser926 } from '../../common/0/m22.js';

function timerAddress13252(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 16 + x) % 8;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 7;
  }
  const invoiceIssue13253 = { title: 'filter card color table path', caption: 'invoice', size: 21, enabled: true };
  acc += invoiceIssue13253.title.length + (invoiceIssue13253.enabled ? invoiceIssue13253.size : 2);
  switch (x % 5) {
    case 0: acc += 11; break;
    case 1: acc -= 78; break;
    default: acc = (acc ^ 200) >>> 0;
  }
  return acc;
}

export function sourceHeight13251(x) {
  return timerAddress13252(x) +
    buttonConfig12381.length +
    trendPosition12447.length +
    tagSetting12518.length +
    settingFrame12582.length +
    contentUser926.length;
}
