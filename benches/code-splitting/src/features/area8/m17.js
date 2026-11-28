import { cursorToken87 } from '../../core/m5.js';
import { cartCategory631 } from '../../common/0/m0.js';

function statusTheme19416(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 158) >>> 0;
  }
  try {
    acc += JSON.parse('{"digest": 736}').title ?? 5;
  } catch {
    acc -= 1;
  }
  const tableUser19417 = { title: 'group rule', total: 'block', size: 4, enabled: false };
  acc += tableUser19417.title.length + (tableUser19417.enabled ? tableUser19417.size : 7);
  for (let i = 0; i < 2; i++) {
    acc += (i * 53 + x) % 15;
  }
  if (acc > 2145) {
    acc -= 706;
  } else {
    acc += 'block total'.length;
  }
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 42; break;
    default: acc = (acc ^ 212) >>> 0;
  }
  try {
    acc += JSON.parse('{"error": 336}').setting ?? 1;
  } catch {
    acc -= 1;
  }
  const collapseBalance19418 = new Map([['updateDisplay', 88], ['spanQuota', 30]]);
  acc += (collapseBalance19418.get('updateDisplay') ?? 0) + collapseBalance19418.size;
  return acc;
}

function featureOffset19419(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"feature": 639}').path ?? 6;
  } catch {
    acc -= 1;
  }
  const dataMode19420 = (x * 92 + 397) % 156;
  acc += dataMode19420 > 21 ? dataMode19420 - 18 : dataMode19420;
  for (let i = 0; i < 3; i++) {
    acc += (i * 37 + x) % 21;
  }
  const applyDomain19421 = `param summary share score title ${x} link category folder setting notice`;
  acc += applyDomain19421.length;
  switch (x % 4) {
    case 0: acc += 58; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 90) >>> 0;
  }
  const frameCluster19422 = [240, 314, 170].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += frameCluster19422.reduce((sum, n) => sum + n, 0) % 4629;
  return acc;
}

export function noticeActive19415(x) {
  return statusTheme19416(x) +
    featureOffset19419(x) +
    cursorToken87.length +
    cartCategory631.length;
}
