import { addDays as dfAddDays } from 'date-fns';
import { flagStep7352 } from './m2.js';
import { auditLimit0 } from '../../core/m0.js';

function heightSetting7514(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"block": 285}').card ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 12;
  }
  const loaderValue7515 = { title: 'filter timer option batch sample', issue: 'scale', size: 22, enabled: true };
  acc += loaderValue7515.title.length + (loaderValue7515.enabled ? loaderValue7515.size : 8);
  try {
    acc += JSON.parse('{"label": 187}').contact ?? 8;
  } catch {
    acc -= 1;
  }
  const sheetWindow7516 = { title: 'count month mode delta cache', contact: 'lookup', size: 29, enabled: true };
  acc += sheetWindow7516.title.length + (sheetWindow7516.enabled ? sheetWindow7516.size : 1);
  const sortData7517 = `buffer limit hidden source ${x} cluster cart issue draft`;
  acc += sortData7517.length;
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 31;
  }
  if (acc > 4685) {
    acc -= 142;
  } else {
    acc += 'content caption track'.length;
  }
  const lookupFolder7518 = [171, 294, 467].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += lookupFolder7518.reduce((sum, n) => sum + n, 0) % 9310;
  return acc;
}

function periodCollapse7519(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 28; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 176) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 12;
  }
  try {
    acc += JSON.parse('{"layout": 913}').period ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 35; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 93) >>> 0;
  }
  try {
    acc += JSON.parse('{"support": 743}').sheet ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function badgeDebounce7513(x) {
  return heightSetting7514(x) +
    periodCollapse7519(x) +
    dfAddDays.length +
    flagStep7352.length +
    auditLimit0.length;
}
