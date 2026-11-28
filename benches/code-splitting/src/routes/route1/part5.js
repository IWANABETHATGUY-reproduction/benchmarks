import { featureHistory5386 } from '../../features/area0/m0.js';
import { rateButton5724 } from '../../features/area0/m23.js';
import { drawerMargin665 } from '../../common/0/m5.js';

function boundEntry6159(x) {
  let acc = x;
  const deleteDelta6160 = new Map([['amountAnchor', 91], ['optionError', 83], ['scoreMode', 23], ['numberDebounce', 13]]);
  acc += (deleteDelta6160.get('amountAnchor') ?? 0) + deleteDelta6160.size;
  switch (x % 4) {
    case 0: acc += 49; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 178) >>> 0;
  }
  try {
    acc += JSON.parse('{"loader": 996}').page ?? 4;
  } catch {
    acc -= 1;
  }
  if (acc > 3558) {
    acc -= 251;
  } else {
    acc += 'dialog summary'.length;
  }
  const contextEmail6161 = (x * 73 + 281) % 264;
  acc += contextEmail6161 > 94 ? contextEmail6161 - 12 : contextEmail6161;
  return acc;
}

function folderRegion6162(x) {
  let acc = x;
  const contactCell6163 = [409, 227, 451, 377, 125, 417].map((n) => n * x + 6).filter((n) => n % 5 === 0);
  acc += contactCell6163.reduce((sum, n) => sum + n, 0) % 1427;
  const queueToken6164 = `style progress payment dialog ${x} category email value`;
  acc += queueToken6164.length;
  if (acc > 3346) {
    acc -= 928;
  } else {
    acc += 'customer domain target share'.length;
  }
  return acc;
}

class PositionAmount6165 {
  constructor(x) {
    this.x = x;
  }
  inputIssue() {
    const x = this.x;
    let acc = x;
    const contentVersion6166 = `pixel amount detail token ${x} footer batch`;
  acc += contentVersion6166.length;
    switch (x % 3) {
    case 0: acc += 38; break;
    case 1: acc -= 45; break;
    default: acc = (acc ^ 198) >>> 0;
  }
    const sortDrawer6167 = { title: 'sample handle task', draft: 'detail', size: 56, enabled: true };
  acc += sortDrawer6167.title.length + (sortDrawer6167.enabled ? sortDrawer6167.size : 2);
    const emailMonth6168 = { title: 'file workspace tooltip', comment: 'upload', size: 43, enabled: false };
  acc += emailMonth6168.title.length + (emailMonth6168.enabled ? emailMonth6168.size : 4);
    acc += this.rateSample();
    return acc;
  }
  rateSample() {
    const x = this.x;
    let acc = x;
    const numberShare6169 = [224, 425, 360, 71, 425, 263, 257].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += numberShare6169.reduce((sum, n) => sum + n, 0) % 8495;
    const selectDrawer6170 = new Map([['mediaDocument', 78], ['cellEntry', 54]]);
  acc += (selectDrawer6170.get('mediaDocument') ?? 0) + selectDrawer6170.size;
    const previewHidden6171 = { title: 'step title', source: 'check', size: 21, enabled: false };
  acc += previewHidden6171.title.length + (previewHidden6171.enabled ? previewHidden6171.size : 5);
    for (let i = 0; i < 4; i++) {
    acc += (i * 20 + x) % 9;
  }
    return acc;
  }
}

function accountCache6172(x) {
  let acc = x;
  const pointChannel6173 = (x * 89 + 548) % 256;
  acc += pointChannel6173 > 110 ? pointChannel6173 - 20 : pointChannel6173;
  switch (x % 5) {
    case 0: acc += 82; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 192) >>> 0;
  }
  return acc;
}

export function paddingVendor6158(x) {
  return boundEntry6159(x) +
    folderRegion6162(x) +
    new PositionAmount6165(x).inputIssue() +
    accountCache6172(x) +
    featureHistory5386.length +
    rateButton5724.length +
    drawerMargin665.length;
}
