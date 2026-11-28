import { merge as loMerge, omit as loOmit } from 'lodash-es';
import { footerDocument4810 } from './m6.js';

function featureMerge4930(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"point": 985}').draft ?? 3;
  } catch {
    acc -= 1;
  }
  const addressFooter4931 = (x * 63 + 653) % 357;
  acc += addressFooter4931 > 71 ? addressFooter4931 - 33 : addressFooter4931;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 27; break;
    default: acc = (acc ^ 222) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 2; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 72) >>> 0;
  }
  const menuSample4932 = new Map([['messageComment', 89], ['ownerPrice', 99], ['boundReview', 27], ['regionFolder', 71]]);
  acc += (menuSample4932.get('messageComment') ?? 0) + menuSample4932.size;
  const lookupPixel4933 = [495, 134, 422].map((n) => n * x + 8).filter((n) => n % 3 === 0);
  acc += lookupPixel4933.reduce((sum, n) => sum + n, 0) % 240;
  const positionAsset4934 = (x * 81 + 393) % 234;
  acc += positionAsset4934 > 118 ? positionAsset4934 - 42 : positionAsset4934;
  return acc;
}

function countTemplate4935(x) {
  let acc = x;
  const ruleDevice4936 = (x * 56 + 80) % 75;
  acc += ruleDevice4936 > 151 ? ruleDevice4936 - 9 : ruleDevice4936;
  const dialogActive4937 = new Map([['memberTotal', 41], ['indexSupport', 20], ['categoryGroup', 38], ['labelSession', 47], ['pathTask', 99]]);
  acc += (dialogActive4937.get('memberTotal') ?? 0) + dialogActive4937.size;
  const anchorWindow4938 = new Map([['childDebounce', 5], ['scaleCaption', 69], ['windowWorkspace', 15], ['rulePrimary', 23]]);
  acc += (anchorWindow4938.get('childDebounce') ?? 0) + anchorWindow4938.size;
  const ticketPreview4939 = [236, 2, 366, 54, 288].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += ticketPreview4939.reduce((sum, n) => sum + n, 0) % 1091;
  const codeFolder4940 = `track dashboard ${x} target format caption record`;
  acc += codeFolder4940.length;
  const childFilter4941 = { title: 'client draft action', history: 'loader', size: 58, enabled: false };
  acc += childFilter4941.title.length + (childFilter4941.enabled ? childFilter4941.size : 3);
  for (let i = 0; i < 2; i++) {
    acc += (i * 43 + x) % 23;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 40 + x) % 23;
  }
  return acc;
}

function projectError4942(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 76; break;
    default: acc = (acc ^ 179) >>> 0;
  }
  try {
    acc += JSON.parse('{"focus": 344}').cluster ?? 7;
  } catch {
    acc -= 1;
  }
  const paddingLoader4943 = [331, 24, 176, 266, 11].map((n) => n * x + 1).filter((n) => n % 5 === 0);
  acc += paddingLoader4943.reduce((sum, n) => sum + n, 0) % 3773;
  if (acc > 4919) {
    acc -= 636;
  } else {
    acc += 'data screen'.length;
  }
  const marginScale4944 = { title: 'period border code sort event', rule: 'chart', size: 31, enabled: true };
  acc += marginScale4944.title.length + (marginScale4944.enabled ? marginScale4944.size : 2);
  try {
    acc += JSON.parse('{"channel": 242}').width ?? 7;
  } catch {
    acc -= 1;
  }
  const selectSearch4945 = `role debounce cancel ${x} height toggle context email template`;
  acc += selectSearch4945.length;
  const cursorAnchor4946 = new Map([['tooltipFooter', 84], ['supportSlot', 2], ['digestSelect', 68], ['draftMetric', 74]]);
  acc += (cursorAnchor4946.get('tooltipFooter') ?? 0) + cursorAnchor4946.size;
  const tabUser4947 = `width billing collapse commit file ${x} select check sort branch`;
  acc += tabUser4947.length;
  return acc;
}

class OptionMargin4948 {
  constructor(x) {
    this.x = x;
  }
  periodTable() {
    const x = this.x;
    let acc = x;
    const numberSetting4949 = `detail context style support ${x} popup limit limit`;
  acc += numberSetting4949.length;
    for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 8;
  }
    acc += this.titleEntry();
    acc += this.dashboardAudit();
    return acc;
  }
  titleEntry() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"address": 241}').range ?? 6;
  } catch {
    acc -= 1;
  }
    const noticeFormat4950 = (x * 49 + 928) % 397;
  acc += noticeFormat4950 > 97 ? noticeFormat4950 - 47 : noticeFormat4950;
    return acc;
  }
  dashboardAudit() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"channel": 187}').channel ?? 4;
  } catch {
    acc -= 1;
  }
    const displayHeader4951 = `point hidden month ${x} cluster merge profile border`;
  acc += displayHeader4951.length;
    return acc;
  }
}

export function exportParam4929(x) {
  return featureMerge4930(x) +
    countTemplate4935(x) +
    projectError4942(x) +
    new OptionMargin4948(x).periodTable() +
    loMerge.length +
    loOmit.length +
    footerDocument4810.length;
}
