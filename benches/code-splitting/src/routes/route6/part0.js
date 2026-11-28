import { primaryField6857 } from './part1.js';
import { deltaQueue5425 } from '../../features/area0/m5.js';
import { featureHistory5386 } from '../../features/area0/m0.js';

function sourceAmount6868(x) {
  let acc = x;
  const streamStatus6869 = [335, 223, 170, 89, 332, 437, 250, 203].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += streamStatus6869.reduce((sum, n) => sum + n, 0) % 3035;
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  const eventColor6870 = new Map([['expandContent', 64], ['markerReport', 93]]);
  acc += (eventColor6870.get('expandContent') ?? 0) + eventColor6870.size;
  const memberStep6871 = { title: 'position route frame format', row: 'card', size: 34, enabled: true };
  acc += memberStep6871.title.length + (memberStep6871.enabled ? memberStep6871.size : 4);
  const colorRate6872 = new Map([['workspaceHover', 89], ['previewCursor', 0], ['markerCheck', 97]]);
  acc += (colorRate6872.get('workspaceHover') ?? 0) + colorRate6872.size;
  const monthCount6873 = new Map([['streamFooter', 77], ['clientUpload', 11], ['popupHeader', 14]]);
  acc += (monthCount6873.get('streamFooter') ?? 0) + monthCount6873.size;
  switch (x % 3) {
    case 0: acc += 83; break;
    case 1: acc -= 72; break;
    default: acc = (acc ^ 245) >>> 0;
  }
  if (acc > 2266) {
    acc -= 505;
  } else {
    acc += 'size child section'.length;
  }
  return acc;
}

class FeaturePoint6874 {
  constructor(x) {
    this.x = x;
  }
  draftTotal() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 93; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 66) >>> 0;
  }
    switch (x % 5) {
    case 0: acc += 76; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 224) >>> 0;
  }
    acc += this.sectionDisplay();
    return acc;
  }
  sectionDisplay() {
    const x = this.x;
    let acc = x;
    const summaryChild6875 = { title: 'upload screen profile row focus', feature: 'email', size: 11, enabled: true };
  acc += summaryChild6875.title.length + (summaryChild6875.enabled ? summaryChild6875.size : 5);
    const cartTicket6876 = { title: 'rule icon', track: 'child', size: 2, enabled: true };
  acc += cartTicket6876.title.length + (cartTicket6876.enabled ? cartTicket6876.size : 5);
    return acc;
  }
}

function primaryParent6877(x) {
  let acc = x;
  if (acc > 1315) {
    acc -= 937;
  } else {
    acc += 'role page cluster'.length;
  }
  switch (x % 5) {
    case 0: acc += 46; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 189) >>> 0;
  }
  const policyView6878 = `table ${x} position`;
  acc += policyView6878.length;
  if (acc > 4924) {
    acc -= 726;
  } else {
    acc += 'scale'.length;
  }
  return acc;
}

export function deleteSheet6867(x) {
  return sourceAmount6868(x) +
    new FeaturePoint6874(x).draftTotal() +
    primaryParent6877(x) +
    primaryField6857.length +
    deltaQueue5425.length +
    featureHistory5386.length;
}
