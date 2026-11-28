import { updateHover266 } from '../../core/m16.js';

function pathShare16196(x) {
  let acc = x;
  const anchorSection16197 = { title: 'issue contact', scope: 'pending', size: 31, enabled: false };
  acc += anchorSection16197.title.length + (anchorSection16197.enabled ? anchorSection16197.size : 7);
  switch (x % 5) {
    case 0: acc += 25; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 167) >>> 0;
  }
  const rateSummary16198 = (x * 35 + 389) % 492;
  acc += rateSummary16198 > 156 ? rateSummary16198 - 41 : rateSummary16198;
  const sizeClient16199 = new Map([['codePrice', 91], ['lookupField', 57], ['totalPath', 58], ['templateReview', 95]]);
  acc += (sizeClient16199.get('codePrice') ?? 0) + sizeClient16199.size;
  if (acc > 1061) {
    acc -= 86;
  } else {
    acc += 'limit'.length;
  }
  const tabScope16200 = { title: 'locale month region tab', city: 'stream', size: 50, enabled: true };
  acc += tabScope16200.title.length + (tabScope16200.enabled ? tabScope16200.size : 9);
  if (acc > 3164) {
    acc -= 425;
  } else {
    acc += 'title rate commit tab'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 24 + x) % 27;
  }
  const dateInput16201 = [252, 338, 260, 398, 11, 382, 147, 86].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += dateInput16201.reduce((sum, n) => sum + n, 0) % 6383;
  return acc;
}

function modeInvoice16202(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 49 + x) % 12;
  }
  const labelDomain16203 = { title: 'view flag user', email: 'pixel', size: 26, enabled: false };
  acc += labelDomain16203.title.length + (labelDomain16203.enabled ? labelDomain16203.size : 1);
  const pointModel16204 = [141, 71, 484, 421, 403, 254].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += pointModel16204.reduce((sum, n) => sum + n, 0) % 4188;
  const reportDashboard16205 = (x * 56 + 127) % 319;
  acc += reportDashboard16205 > 70 ? reportDashboard16205 - 28 : reportDashboard16205;
  const itemError16206 = `stream ${x} screen report delete issue`;
  acc += itemError16206.length;
  const bufferSource16207 = new Map([['ruleRole', 58], ['paymentContact', 62], ['channelField', 47], ['scaleMember', 60]]);
  acc += (bufferSource16207.get('ruleRole') ?? 0) + bufferSource16207.size;
  const modelExport16208 = new Map([['emailReview', 98], ['themeSort', 15]]);
  acc += (modelExport16208.get('emailReview') ?? 0) + modelExport16208.size;
  return acc;
}

class ClientExpand16209 {
  constructor(x) {
    this.x = x;
  }
  linkAsset() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 40; break;
    case 1: acc -= 63; break;
    default: acc = (acc ^ 254) >>> 0;
  }
    acc += this.messageMetric();
    acc += this.limitCity();
    return acc;
  }
  messageMetric() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 57 + x) % 27;
  }
    return acc;
  }
  limitCity() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 4; i++) {
    acc += (i * 44 + x) % 10;
  }
    return acc;
  }
}

export function calendarCancel16195(x) {
  return pathShare16196(x) +
    modeInvoice16202(x) +
    new ClientExpand16209(x).linkAsset() +
    updateHover266.length;
}
