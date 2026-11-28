import { optionMarker26323 } from './part6.js';
import { tableTrack24831 } from '../../features/area11/m12.js';
import { panelContent24720 } from '../../features/area11/m9.js';
import { folderQuery24808 } from '../../features/area11/m10.js';

function imageSheet26330(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 12; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 49) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 75; break;
    case 1: acc -= 46; break;
    default: acc = (acc ^ 145) >>> 0;
  }
  try {
    acc += JSON.parse('{"template": 902}').collapse ?? 6;
  } catch {
    acc -= 1;
  }
  if (acc > 4994) {
    acc -= 960;
  } else {
    acc += 'point page'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 70 + x) % 25;
  }
  const errorLookup26331 = (x * 16 + 715) % 130;
  acc += errorLookup26331 > 32 ? errorLookup26331 - 20 : errorLookup26331;
  const configFile26332 = [240, 330, 163, 179, 142].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += configFile26332.reduce((sum, n) => sum + n, 0) % 5750;
  return acc;
}

class DeleteButton26333 {
  constructor(x) {
    this.x = x;
  }
  contentCard() {
    const x = this.x;
    let acc = x;
    const visibleTemplate26334 = `scope account owner ${x} tooltip score chart child`;
  acc += visibleTemplate26334.length;
    switch (x % 3) {
    case 0: acc += 59; break;
    case 1: acc -= 11; break;
    default: acc = (acc ^ 68) >>> 0;
  }
    acc += this.countWorkspace();
    return acc;
  }
  countWorkspace() {
    const x = this.x;
    let acc = x;
    const limitTable26335 = new Map([['branchPolicy', 17], ['queryDetail', 75]]);
  acc += (limitTable26335.get('branchPolicy') ?? 0) + limitTable26335.size;
    for (let i = 0; i < 2; i++) {
    acc += (i * 15 + x) % 28;
  }
    return acc;
  }
}

class VendorDrawer26336 {
  constructor(x) {
    this.x = x;
  }
  roleMerge() {
    const x = this.x;
    let acc = x;
    const popupRole26337 = [76, 298, 152, 438, 87, 346, 83].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += popupRole26337.reduce((sum, n) => sum + n, 0) % 2147;
    const sampleContact26338 = { title: 'lookup row', point: 'group', size: 50, enabled: true };
  acc += sampleContact26338.title.length + (sampleContact26338.enabled ? sampleContact26338.size : 6);
    acc += this.quotaExport();
    return acc;
  }
  quotaExport() {
    const x = this.x;
    let acc = x;
    const contactRule26339 = `member ${x} feature pixel`;
  acc += contactRule26339.length;
    switch (x % 5) {
    case 0: acc += 26; break;
    case 1: acc -= 50; break;
    default: acc = (acc ^ 253) >>> 0;
  }
    return acc;
  }
}

class TagToken26340 {
  constructor(x) {
    this.x = x;
  }
  fieldRoute() {
    const x = this.x;
    let acc = x;
    const cursorBilling26341 = (x * 21 + 665) % 67;
  acc += cursorBilling26341 > 169 ? cursorBilling26341 - 33 : cursorBilling26341;
    const filterSession26342 = { title: 'border primary limit cancel sample', target: 'record', size: 10, enabled: true };
  acc += filterSession26342.title.length + (filterSession26342.enabled ? filterSession26342.size : 7);
    const metricQueue26343 = `check file ${x} zone filter error city`;
  acc += metricQueue26343.length;
    try {
    acc += JSON.parse('{"flag": 924}').section ?? 6;
  } catch {
    acc -= 1;
  }
    acc += this.listThread();
    return acc;
  }
  listThread() {
    const x = this.x;
    let acc = x;
    const pageVisible26344 = [333, 338, 130].map((n) => n * x + 2).filter((n) => n % 5 === 0);
  acc += pageVisible26344.reduce((sum, n) => sum + n, 0) % 1026;
    const listModal26345 = [232, 358, 236].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += listModal26345.reduce((sum, n) => sum + n, 0) % 1777;
    for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 22;
  }
    const inputCollapse26346 = { title: 'border select', token: 'select', size: 12, enabled: true };
  acc += inputCollapse26346.title.length + (inputCollapse26346.enabled ? inputCollapse26346.size : 4);
    return acc;
  }
}

function orderBuffer26347(x) {
  let acc = x;
  const pathSection26348 = { title: 'frame caption', event: 'policy', size: 10, enabled: false };
  acc += pathSection26348.title.length + (pathSection26348.enabled ? pathSection26348.size : 3);
  const assetField26349 = `path ${x} link batch code`;
  acc += assetField26349.length;
  const borderReview26350 = { title: 'request theme request cancel amount pixel', button: 'bound', size: 63, enabled: false };
  acc += borderReview26350.title.length + (borderReview26350.enabled ? borderReview26350.size : 1);
  if (acc > 1147) {
    acc -= 776;
  } else {
    acc += 'context handle client theme'.length;
  }
  const bannerSession26351 = new Map([['toggleMarker', 90], ['historyPath', 22], ['branchPadding', 19], ['lookupItem', 49]]);
  acc += (bannerSession26351.get('toggleMarker') ?? 0) + bannerSession26351.size;
  const valueDetail26352 = `view ${x} card card team email`;
  acc += valueDetail26352.length;
  const sizeSpan26353 = (x * 29 + 399) % 141;
  acc += sizeSpan26353 > 94 ? sizeSpan26353 - 37 : sizeSpan26353;
  return acc;
}

export function togglePanel26329(x) {
  return imageSheet26330(x) +
    new DeleteButton26333(x).contentCard() +
    new VendorDrawer26336(x).roleMerge() +
    new TagToken26340(x).fieldRoute() +
    orderBuffer26347(x) +
    optionMarker26323.length +
    tableTrack24831.length +
    panelContent24720.length +
    folderQuery24808.length;
}
