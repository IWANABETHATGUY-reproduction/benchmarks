import { sizeCell8 } from '../../core/m1.js';
import { expandFeature24 } from '../../core/m2.js';

class LayoutIndex913 {
  constructor(x) {
    this.x = x;
  }
  auditRow() {
    const x = this.x;
    let acc = x;
    if (acc > 2432) {
    acc -= 493;
  } else {
    acc += 'role history padding tooltip'.length;
  }
    if (acc > 1040) {
    acc -= 848;
  } else {
    acc += 'zone'.length;
  }
    for (let i = 0; i < 4; i++) {
    acc += (i * 72 + x) % 20;
  }
    acc += this.dialogIssue();
    acc += this.borderSort();
    return acc;
  }
  dialogIssue() {
    const x = this.x;
    let acc = x;
    const trackDocument914 = { title: 'region user screen', folder: 'shadow', size: 51, enabled: false };
  acc += trackDocument914.title.length + (trackDocument914.enabled ? trackDocument914.size : 5);
    const paymentVisible915 = (x * 65 + 927) % 18;
  acc += paymentVisible915 > 48 ? paymentVisible915 - 4 : paymentVisible915;
    switch (x % 4) {
    case 0: acc += 43; break;
    case 1: acc -= 23; break;
    default: acc = (acc ^ 203) >>> 0;
  }
    return acc;
  }
  borderSort() {
    const x = this.x;
    let acc = x;
    const tooltipData916 = `panel hover field screen period ${x} active limit region region`;
  acc += tooltipData916.length;
    const commitWorkspace917 = { title: 'device item route', card: 'expand', size: 19, enabled: true };
  acc += commitWorkspace917.title.length + (commitWorkspace917.enabled ? commitWorkspace917.size : 7);
    if (acc > 3212) {
    acc -= 163;
  } else {
    acc += 'width'.length;
  }
    return acc;
  }
}

function styleCollapse918(x) {
  let acc = x;
  if (acc > 2376) {
    acc -= 862;
  } else {
    acc += 'caption picker batch source'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 55 + x) % 26;
  }
  const childOrder919 = (x * 23 + 704) % 253;
  acc += childOrder919 > 157 ? childOrder919 - 13 : childOrder919;
  return acc;
}

function layoutChild920(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"query": 524}').chart ?? 9;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 67 + x) % 25;
  }
  const modelTitle921 = `delete policy ${x} cell`;
  acc += modelTitle921.length;
  if (acc > 4783) {
    acc -= 945;
  } else {
    acc += 'vendor caption entry group'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 33 + x) % 28;
  }
  return acc;
}

export function headerUser912(x) {
  return new LayoutIndex913(x).auditRow() +
    styleCollapse918(x) +
    layoutChild920(x) +
    sizeCell8.length +
    expandFeature24.length;
}
