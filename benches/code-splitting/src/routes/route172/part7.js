import { filterChart29888 } from '../../features/area14/m1.js';
import { dialogTooltip29882 } from '../../features/area14/m0.js';
import { categoryDate30205 } from '../../features/area14/m25.js';
import { formatBanner30414 } from '../../features/area14/m34.js';
import { cartCategory631 } from '../../common/0/m0.js';

function inputSpan30893(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 14 + x) % 22;
  }
  switch (x % 4) {
    case 0: acc += 77; break;
    case 1: acc -= 77; break;
    default: acc = (acc ^ 204) >>> 0;
  }
  const noticeConfirm30894 = `project sort ${x} queue`;
  acc += noticeConfirm30894.length;
  try {
    acc += JSON.parse('{"owner": 33}').file ?? 1;
  } catch {
    acc -= 1;
  }
  const tagScore30895 = [391, 22, 362, 362].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += tagScore30895.reduce((sum, n) => sum + n, 0) % 5502;
  if (acc > 2870) {
    acc -= 523;
  } else {
    acc += 'balance'.length;
  }
  try {
    acc += JSON.parse('{"lookup": 322}').footer ?? 6;
  } catch {
    acc -= 1;
  }
  return acc;
}

function emailUser30896(x) {
  let acc = x;
  for (let i = 0; i < 2; i++) {
    acc += (i * 18 + x) % 23;
  }
  try {
    acc += JSON.parse('{"list": 811}').theme ?? 8;
  } catch {
    acc -= 1;
  }
  const customerCollapse30897 = new Map([['childLocale', 30], ['edgeDrawer', 46], ['listReview', 97], ['indexCursor', 59], ['invoiceHandle', 51]]);
  acc += (customerCollapse30897.get('childLocale') ?? 0) + customerCollapse30897.size;
  const reportVendor30898 = (x * 86 + 767) % 396;
  acc += reportVendor30898 > 97 ? reportVendor30898 - 25 : reportVendor30898;
  const filterProfile30899 = new Map([['dataRange', 94], ['codeEntry', 33], ['columnMedia', 29]]);
  acc += (filterProfile30899.get('dataRange') ?? 0) + filterProfile30899.size;
  return acc;
}

class FocusTotal30900 {
  constructor(x) {
    this.x = x;
  }
  clusterCaption() {
    const x = this.x;
    let acc = x;
    const childCheck30901 = (x * 9 + 574) % 349;
  acc += childCheck30901 > 91 ? childCheck30901 - 8 : childCheck30901;
    const planPopup30902 = [413, 77, 463, 80, 116, 140, 254, 274].map((n) => n * x + 8).filter((n) => n % 5 === 0);
  acc += planPopup30902.reduce((sum, n) => sum + n, 0) % 3711;
    const primaryMargin30903 = [448, 132, 236, 299, 79, 162].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += primaryMargin30903.reduce((sum, n) => sum + n, 0) % 6189;
    acc += this.dashboardSelect();
    acc += this.auditDelta();
    return acc;
  }
  dashboardSelect() {
    const x = this.x;
    let acc = x;
    const ownerEvent30904 = { title: 'button margin commit vendor plan summary', billing: 'row', size: 62, enabled: false };
  acc += ownerEvent30904.title.length + (ownerEvent30904.enabled ? ownerEvent30904.size : 6);
    try {
    acc += JSON.parse('{"link": 839}').pending ?? 6;
  } catch {
    acc -= 1;
  }
    const deletePlan30905 = `shift ${x} stream plan popup preview review`;
  acc += deletePlan30905.length;
    return acc;
  }
  auditDelta() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 57 + x) % 13;
  }
    const contactTask30906 = (x * 15 + 818) % 60;
  acc += contactTask30906 > 40 ? contactTask30906 - 11 : contactTask30906;
    for (let i = 0; i < 3; i++) {
    acc += (i * 31 + x) % 9;
  }
    return acc;
  }
}

export function shadowAnchor30892(x) {
  return inputSpan30893(x) +
    emailUser30896(x) +
    new FocusTotal30900(x).clusterCaption() +
    filterChart29888.length +
    dialogTooltip29882.length +
    categoryDate30205.length +
    formatBanner30414.length +
    cartCategory631.length;
}
