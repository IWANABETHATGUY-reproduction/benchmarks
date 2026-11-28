import { teamDisplay14825 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';

function previewDocument14846(x) {
  let acc = x;
  const indexPosition14847 = [492, 180, 80].map((n) => n * x + 9).filter((n) => n % 4 === 0);
  acc += indexPosition14847.reduce((sum, n) => sum + n, 0) % 2545;
  switch (x % 5) {
    case 0: acc += 49; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 65) >>> 0;
  }
  if (acc > 4879) {
    acc -= 786;
  } else {
    acc += 'panel index tag'.length;
  }
  const periodColor14848 = `padding tag city locale ${x} quota header title month`;
  acc += periodColor14848.length;
  return acc;
}

function clientAddress14849(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 73; break;
    case 1: acc -= 25; break;
    default: acc = (acc ^ 4) >>> 0;
  }
  const auditData14850 = (x * 14 + 555) % 13;
  acc += auditData14850 > 173 ? auditData14850 - 1 : auditData14850;
  const modeModel14851 = { title: 'delta amount cart close section price', hover: 'cache', size: 31, enabled: false };
  acc += modeModel14851.title.length + (modeModel14851.enabled ? modeModel14851.size : 7);
  const issueColor14852 = [312, 1, 151, 31, 87, 144].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += issueColor14852.reduce((sum, n) => sum + n, 0) % 8118;
  return acc;
}

export function templateSample14845(x) {
  return previewDocument14846(x) +
    clientAddress14849(x) +
    teamDisplay14825.length +
    auditLimit0.length;
}

export default function render(x) {
  return templateSample14845(x);
}
