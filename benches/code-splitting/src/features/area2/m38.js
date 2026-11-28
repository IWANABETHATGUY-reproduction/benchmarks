import { clientSize405 } from '../../core/m24.js';

function ruleClose9656(x) {
  let acc = x;
  const itemPicker9657 = [359, 458, 120].map((n) => n * x + 4).filter((n) => n % 4 === 0);
  acc += itemPicker9657.reduce((sum, n) => sum + n, 0) % 7898;
  switch (x % 3) {
    case 0: acc += 81; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 225) >>> 0;
  }
  const trackPicker9658 = `rate thread ${x} image summary stream history model`;
  acc += trackPicker9658.length;
  return acc;
}

function profileEmail9659(x) {
  let acc = x;
  const paymentRow9660 = `period device version editor ${x} update edge`;
  acc += paymentRow9660.length;
  const featureLoader9661 = [272, 100, 139, 149, 426].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += featureLoader9661.reduce((sum, n) => sum + n, 0) % 2593;
  const footerMedia9662 = new Map([['storePeriod', 93], ['debounceEntry', 66]]);
  acc += (footerMedia9662.get('storePeriod') ?? 0) + footerMedia9662.size;
  const calendarRegion9663 = [168, 223, 306, 144, 423, 93, 254, 62].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += calendarRegion9663.reduce((sum, n) => sum + n, 0) % 4221;
  return acc;
}

function reviewDialog9664(x) {
  let acc = x;
  const supportSize9665 = `zone cell ${x} thread price cancel target`;
  acc += supportSize9665.length;
  switch (x % 3) {
    case 0: acc += 35; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 54) >>> 0;
  }
  try {
    acc += JSON.parse('{"stream": 644}').editor ?? 5;
  } catch {
    acc -= 1;
  }
  const statusEditor9666 = new Map([['documentBilling', 82], ['buttonChart', 8]]);
  acc += (statusEditor9666.get('documentBilling') ?? 0) + statusEditor9666.size;
  return acc;
}

function optionRecord9667(x) {
  let acc = x;
  if (acc > 3990) {
    acc -= 804;
  } else {
    acc += 'feature file plan'.length;
  }
  const childZone9668 = { title: 'padding menu thread share', rate: 'scope', size: 42, enabled: true };
  acc += childZone9668.title.length + (childZone9668.enabled ? childZone9668.size : 4);
  try {
    acc += JSON.parse('{"value": 111}').sort ?? 4;
  } catch {
    acc -= 1;
  }
  const vendorOwner9669 = (x * 22 + 537) % 257;
  acc += vendorOwner9669 > 195 ? vendorOwner9669 - 43 : vendorOwner9669;
  return acc;
}

function modeSeries9670(x) {
  let acc = x;
  const configDigest9671 = { title: 'branch cluster', result: 'notice', size: 31, enabled: false };
  acc += configDigest9671.title.length + (configDigest9671.enabled ? configDigest9671.size : 8);
  try {
    acc += JSON.parse('{"payment": 768}').target ?? 5;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 50; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 207) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 47 + x) % 22;
  }
  return acc;
}

function contentField9672(x) {
  let acc = x;
  if (acc > 4030) {
    acc -= 793;
  } else {
    acc += 'header'.length;
  }
  const progressAmount9673 = { title: 'slot table range limit', shadow: 'tag', size: 23, enabled: false };
  acc += progressAmount9673.title.length + (progressAmount9673.enabled ? progressAmount9673.size : 9);
  for (let i = 0; i < 4; i++) {
    acc += (i * 17 + x) % 28;
  }
  const digestReport9674 = new Map([['lookupAnchor', 5], ['deviceActive', 57], ['searchUser', 85], ['planEvent', 8], ['optionSupport', 17]]);
  acc += (digestReport9674.get('lookupAnchor') ?? 0) + digestReport9674.size;
  const debounceProfile9675 = [97, 160, 69, 467].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += debounceProfile9675.reduce((sum, n) => sum + n, 0) % 7041;
  const countAccount9676 = new Map([['pickerGroup', 44], ['threadShadow', 71], ['displayUpdate', 21], ['settingFlag', 40]]);
  acc += (countAccount9676.get('pickerGroup') ?? 0) + countAccount9676.size;
  return acc;
}

function templateComment9677(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"confirm": 36}').menu ?? 7;
  } catch {
    acc -= 1;
  }
  const menuAudit9678 = `visible banner workspace preview dialog ${x} sample batch member`;
  acc += menuAudit9678.length;
  const listCommit9679 = [392, 419, 148, 348, 413, 241].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += listCommit9679.reduce((sum, n) => sum + n, 0) % 6459;
  return acc;
}

class PanelCache9680 {
  constructor(x) {
    this.x = x;
  }
  borderMenu() {
    const x = this.x;
    let acc = x;
    const labelThread9681 = new Map([['queryClient', 8], ['mediaSheet', 61], ['visibleColumn', 7]]);
  acc += (labelThread9681.get('queryClient') ?? 0) + labelThread9681.size;
    return acc;
  }
}

export function cacheCell9655(x) {
  return ruleClose9656(x) +
    profileEmail9659(x) +
    reviewDialog9664(x) +
    optionRecord9667(x) +
    modeSeries9670(x) +
    contentField9672(x) +
    templateComment9677(x) +
    new PanelCache9680(x).borderMenu() +
    clientSize405.length;
}
