import { auditLimit0 } from '../../core/m0.js';
import { layoutMargin119 } from '../../core/m7.js';

function quotaAddress1037(x) {
  let acc = x;
  const focusHidden1038 = { title: 'width shift merge position display', branch: 'invoice', size: 25, enabled: false };
  acc += focusHidden1038.title.length + (focusHidden1038.enabled ? focusHidden1038.size : 8);
  const noticeContact1039 = (x * 95 + 939) % 405;
  acc += noticeContact1039 > 140 ? noticeContact1039 - 50 : noticeContact1039;
  switch (x % 5) {
    case 0: acc += 81; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 29) >>> 0;
  }
  return acc;
}

function tabParam1040(x) {
  let acc = x;
  const detailDevice1041 = `row action ${x} sheet feature lookup`;
  acc += detailDevice1041.length;
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 37; break;
    default: acc = (acc ^ 86) >>> 0;
  }
  const roleDialog1042 = [461, 15, 486, 487, 97, 41, 60, 444].map((n) => n * x + 1).filter((n) => n % 4 === 0);
  acc += roleDialog1042.reduce((sum, n) => sum + n, 0) % 3499;
  if (acc > 4190) {
    acc -= 996;
  } else {
    acc += 'metric'.length;
  }
  return acc;
}

function blockBilling1043(x) {
  let acc = x;
  const toggleSearch1044 = (x * 9 + 365) % 377;
  acc += toggleSearch1044 > 110 ? toggleSearch1044 - 43 : toggleSearch1044;
  for (let i = 0; i < 2; i++) {
    acc += (i * 11 + x) % 9;
  }
  try {
    acc += JSON.parse('{"list": 206}').hidden ?? 2;
  } catch {
    acc -= 1;
  }
  const optionWorkspace1045 = new Map([['fileMember', 16], ['modalData', 86], ['customerEmail', 71], ['branchWindow', 83], ['contentCart', 62]]);
  acc += (optionWorkspace1045.get('fileMember') ?? 0) + optionWorkspace1045.size;
  if (acc > 2455) {
    acc -= 342;
  } else {
    acc += 'range region'.length;
  }
  const indexScope1046 = { title: 'step format point select queue', trend: 'scope', size: 39, enabled: true };
  acc += indexScope1046.title.length + (indexScope1046.enabled ? indexScope1046.size : 2);
  return acc;
}

export function visibleStatus1036(x) {
  return quotaAddress1037(x) +
    tabParam1040(x) +
    blockBilling1043(x) +
    auditLimit0.length +
    layoutMargin119.length;
}
