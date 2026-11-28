import { contactLayout19406 } from '../../features/area8/m16.js';
import { valueCode19200 } from '../../features/area8/m4.js';
import { scaleDocument981 } from '../../common/0/m26.js';

class TargetChild19783 {
  constructor(x) {
    this.x = x;
  }
  requestTemplate() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 98; break;
    case 1: acc -= 34; break;
    default: acc = (acc ^ 159) >>> 0;
  }
    acc += this.codeProfile();
    acc += this.commitApply();
    return acc;
  }
  codeProfile() {
    const x = this.x;
    let acc = x;
    const deleteModal19784 = `progress price batch icon detail ${x} error setting batch`;
  acc += deleteModal19784.length;
    return acc;
  }
  commitApply() {
    const x = this.x;
    let acc = x;
    const addressScope19785 = [456, 361, 245, 341].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += addressScope19785.reduce((sum, n) => sum + n, 0) % 2649;
    return acc;
  }
}

class MenuExport19786 {
  constructor(x) {
    this.x = x;
  }
  pickerDelta() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 30) >>> 0;
  }
    try {
    acc += JSON.parse('{"point": 716}').check ?? 4;
  } catch {
    acc -= 1;
  }
    acc += this.sourceModel();
    acc += this.modalEntry();
    return acc;
  }
  sourceModel() {
    const x = this.x;
    let acc = x;
    const titleCheck19787 = `handle card ${x} metric`;
  acc += titleCheck19787.length;
    try {
    acc += JSON.parse('{"share": 621}').record ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  modalEntry() {
    const x = this.x;
    let acc = x;
    const historyFocus19788 = `error ${x} upload pending folder`;
  acc += historyFocus19788.length;
    const localeMenu19789 = (x * 75 + 390) % 357;
  acc += localeMenu19789 > 55 ? localeMenu19789 - 20 : localeMenu19789;
    return acc;
  }
}

function commitCard19790(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 6; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 195) >>> 0;
  }
  const cursorRow19791 = `tooltip chart sort path ${x} sheet field policy email category`;
  acc += cursorRow19791.length;
  const accountIcon19792 = (x * 26 + 763) % 18;
  acc += accountIcon19792 > 156 ? accountIcon19792 - 44 : accountIcon19792;
  const shiftCommit19793 = new Map([['cacheMarker', 42], ['templateRule', 13], ['monthMonth', 34], ['pendingLayout', 0], ['policyStatus', 78]]);
  acc += (shiftCommit19793.get('cacheMarker') ?? 0) + shiftCommit19793.size;
  const labelChannel19794 = { title: 'loader shadow modal', toggle: 'height', size: 51, enabled: false };
  acc += labelChannel19794.title.length + (labelChannel19794.enabled ? labelChannel19794.size : 8);
  return acc;
}

function sectionFilter19795(x) {
  let acc = x;
  const contentSelect19796 = [245, 329, 307, 27].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += contentSelect19796.reduce((sum, n) => sum + n, 0) % 3615;
  const seriesCaption19797 = (x * 57 + 150) % 456;
  acc += seriesCaption19797 > 129 ? seriesCaption19797 - 30 : seriesCaption19797;
  const linkEmail19798 = (x * 83 + 660) % 403;
  acc += linkEmail19798 > 120 ? linkEmail19798 - 34 : linkEmail19798;
  const rangeSearch19799 = (x * 38 + 881) % 336;
  acc += rangeSearch19799 > 24 ? rangeSearch19799 - 12 : rangeSearch19799;
  const tooltipFilter19800 = [33, 182, 114, 11, 213].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += tooltipFilter19800.reduce((sum, n) => sum + n, 0) % 2315;
  const numberPlan19801 = (x * 22 + 645) % 390;
  acc += numberPlan19801 > 58 ? numberPlan19801 - 22 : numberPlan19801;
  for (let i = 0; i < 2; i++) {
    acc += (i * 21 + x) % 13;
  }
  return acc;
}

function applyMenu19802(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 51; break;
    case 1: acc -= 7; break;
    default: acc = (acc ^ 228) >>> 0;
  }
  const priceDraft19803 = [488, 321, 346, 66, 473].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += priceDraft19803.reduce((sum, n) => sum + n, 0) % 2470;
  for (let i = 0; i < 4; i++) {
    acc += (i * 77 + x) % 8;
  }
  switch (x % 4) {
    case 0: acc += 90; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 151) >>> 0;
  }
  if (acc > 1795) {
    acc -= 685;
  } else {
    acc += 'format check billing'.length;
  }
  return acc;
}

export function userMedia19782(x) {
  return new TargetChild19783(x).requestTemplate() +
    new MenuExport19786(x).pickerDelta() +
    commitCard19790(x) +
    sectionFilter19795(x) +
    applyMenu19802(x) +
    contactLayout19406.length +
    valueCode19200.length +
    scaleDocument981.length;
}
