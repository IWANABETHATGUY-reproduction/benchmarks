import { filterChart29888 } from './m1.js';
import { dialogTooltip29882 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';
import { screenAnchor645 } from '../../common/0/m2.js';

function handleSource29988(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"list": 299}').confirm ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 5) {
    case 0: acc += 93; break;
    case 1: acc -= 96; break;
    default: acc = (acc ^ 215) >>> 0;
  }
  const issueWindow29989 = [223, 499, 248].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += issueWindow29989.reduce((sum, n) => sum + n, 0) % 9780;
  const pathCollapse29990 = { title: 'screen account', card: 'sheet', size: 37, enabled: false };
  acc += pathCollapse29990.title.length + (pathCollapse29990.enabled ? pathCollapse29990.size : 2);
  try {
    acc += JSON.parse('{"width": 988}').route ?? 6;
  } catch {
    acc -= 1;
  }
  const batchVisible29991 = new Map([['exportRange', 38], ['confirmFile', 24], ['roleParam', 32]]);
  acc += (batchVisible29991.get('exportRange') ?? 0) + batchVisible29991.size;
  if (acc > 1185) {
    acc -= 144;
  } else {
    acc += 'border zone export'.length;
  }
  return acc;
}

function viewPage29992(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 50 + x) % 31;
  }
  try {
    acc += JSON.parse('{"shift": 481}').action ?? 9;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"cart": 732}').channel ?? 8;
  } catch {
    acc -= 1;
  }
  if (acc > 1170) {
    acc -= 296;
  } else {
    acc += 'domain'.length;
  }
  const widthQueue29993 = [394, 340, 261, 161, 95, 138, 45].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += widthQueue29993.reduce((sum, n) => sum + n, 0) % 3700;
  const menuBalance29994 = { title: 'list dashboard lookup project score date', month: 'address', size: 31, enabled: true };
  acc += menuBalance29994.title.length + (menuBalance29994.enabled ? menuBalance29994.size : 1);
  return acc;
}

class ColorCity29995 {
  constructor(x) {
    this.x = x;
  }
  timerCart() {
    const x = this.x;
    let acc = x;
    const dataComment29996 = { title: 'height user draft margin', series: 'merge', size: 55, enabled: false };
  acc += dataComment29996.title.length + (dataComment29996.enabled ? dataComment29996.size : 5);
    return acc;
  }
}

export function focusTarget29987(x) {
  return handleSource29988(x) +
    viewPage29992(x) +
    new ColorCity29995(x).timerCart() +
    filterChart29888.length +
    dialogTooltip29882.length +
    auditLimit0.length +
    screenAnchor645.length;
}
