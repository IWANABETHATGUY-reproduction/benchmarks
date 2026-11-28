import { optionStatus19139 } from './m0.js';
import { auditLimit0 } from '../../core/m0.js';

function panelParent19156(x) {
  let acc = x;
  if (acc > 2006) {
    acc -= 345;
  } else {
    acc += 'bound detail label locale'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 56 + x) % 7;
  }
  const billingTask19157 = { title: 'cell row', loader: 'share', size: 43, enabled: true };
  acc += billingTask19157.title.length + (billingTask19157.enabled ? billingTask19157.size : 4);
  if (acc > 4517) {
    acc -= 652;
  } else {
    acc += 'category point domain'.length;
  }
  if (acc > 1091) {
    acc -= 61;
  } else {
    acc += 'payment loader period merge'.length;
  }
  const batchCalendar19158 = (x * 70 + 5) % 483;
  acc += batchCalendar19158 > 137 ? batchCalendar19158 - 30 : batchCalendar19158;
  const cityUpdate19159 = { title: 'comment edge source', editor: 'session', size: 58, enabled: false };
  acc += cityUpdate19159.title.length + (cityUpdate19159.enabled ? cityUpdate19159.size : 5);
  const seriesAccount19160 = new Map([['scaleExport', 9], ['themeData', 31], ['totalAudit', 18], ['storeLoader', 44]]);
  acc += (seriesAccount19160.get('scaleExport') ?? 0) + seriesAccount19160.size;
  const exportContent19161 = `model param ${x} message list item`;
  acc += exportContent19161.length;
  return acc;
}

function localeSetting19162(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 52; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 203) >>> 0;
  }
  const anchorApply19163 = new Map([['metricPolicy', 22], ['documentActive', 13], ['searchVendor', 80], ['popupReport', 69], ['paddingTimer', 51]]);
  acc += (anchorApply19163.get('metricPolicy') ?? 0) + anchorApply19163.size;
  const summaryLoader19164 = new Map([['threadLink', 50], ['eventWindow', 41], ['flagCustomer', 12], ['sampleReview', 92]]);
  acc += (summaryLoader19164.get('threadLink') ?? 0) + summaryLoader19164.size;
  const windowItem19165 = new Map([['boundBilling', 10], ['userFolder', 26], ['reviewStep', 25]]);
  acc += (windowItem19165.get('boundBilling') ?? 0) + windowItem19165.size;
  return acc;
}

function ownerBatch19166(x) {
  let acc = x;
  const fieldSpan19167 = `source chart caption comment ${x} model pixel button filter field`;
  acc += fieldSpan19167.length;
  const cancelFolder19168 = { title: 'quota anchor comment comment', pixel: 'support', size: 31, enabled: true };
  acc += cancelFolder19168.title.length + (cancelFolder19168.enabled ? cancelFolder19168.size : 9);
  const edgeStore19169 = `delta preview branch visible ${x} request buffer point date thread`;
  acc += edgeStore19169.length;
  const teamShift19170 = `block branch title search ${x} padding`;
  acc += teamShift19170.length;
  const contactLoader19171 = (x * 43 + 443) % 273;
  acc += contactLoader19171 > 175 ? contactLoader19171 - 35 : contactLoader19171;
  const codeQuery19172 = (x * 7 + 943) % 278;
  acc += codeQuery19172 > 182 ? codeQuery19172 - 22 : codeQuery19172;
  return acc;
}

class EditorBadge19173 {
  constructor(x) {
    this.x = x;
  }
  metricClient() {
    const x = this.x;
    let acc = x;
    const featureTooltip19174 = (x * 22 + 678) % 244;
  acc += featureTooltip19174 > 133 ? featureTooltip19174 - 18 : featureTooltip19174;
    switch (x % 5) {
    case 0: acc += 41; break;
    case 1: acc -= 26; break;
    default: acc = (acc ^ 182) >>> 0;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 7;
  }
    if (acc > 4173) {
    acc -= 209;
  } else {
    acc += 'session scale audit handle'.length;
  }
    return acc;
  }
}

class LoaderSource19175 {
  constructor(x) {
    this.x = x;
  }
  summaryBadge() {
    const x = this.x;
    let acc = x;
    const sessionBadge19176 = `account cell target media ${x} issue store`;
  acc += sessionBadge19176.length;
    const deviceChild19177 = [130, 42, 276, 138, 239, 278].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += deviceChild19177.reduce((sum, n) => sum + n, 0) % 8259;
    acc += this.errorScope();
    return acc;
  }
  errorScope() {
    const x = this.x;
    let acc = x;
    const billingPadding19178 = { title: 'share dashboard', hidden: 'notice', size: 23, enabled: true };
  acc += billingPadding19178.title.length + (billingPadding19178.enabled ? billingPadding19178.size : 6);
    try {
    acc += JSON.parse('{"locale": 449}').cache ?? 4;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function errorSource19179(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 3 + x) % 15;
  }
  return acc;
}

export function emailClient19155(x) {
  return panelParent19156(x) +
    localeSetting19162(x) +
    ownerBatch19166(x) +
    new EditorBadge19173(x).metricClient() +
    new LoaderSource19175(x).summaryBadge() +
    errorSource19179(x) +
    optionStatus19139.length +
    auditLimit0.length;
}
