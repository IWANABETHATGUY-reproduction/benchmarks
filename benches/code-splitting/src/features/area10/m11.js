import { throttle as loThrottle, zip as loZip } from 'lodash-es';
import { auditLimit0 } from '../../core/m0.js';

function collapseMerge22990(x) {
  let acc = x;
  const selectGroup22991 = new Map([['activeCount', 21], ['rateRange', 74], ['dialogTask', 70], ['messageEdge', 79], ['policyPoint', 45]]);
  acc += (selectGroup22991.get('activeCount') ?? 0) + selectGroup22991.size;
  if (acc > 1449) {
    acc -= 977;
  } else {
    acc += 'calendar score preview'.length;
  }
  const colorLabel22992 = new Map([['widthScope', 20], ['sampleHeight', 89], ['actionSetting', 73], ['sizeLimit', 93]]);
  acc += (colorLabel22992.get('widthScope') ?? 0) + colorLabel22992.size;
  try {
    acc += JSON.parse('{"shift": 358}').popup ?? 3;
  } catch {
    acc -= 1;
  }
  const noticeClose22993 = new Map([['settingTooltip', 63], ['settingCount', 22], ['menuError', 37]]);
  acc += (noticeClose22993.get('settingTooltip') ?? 0) + noticeClose22993.size;
  const drawerError22994 = (x * 20 + 193) % 343;
  acc += drawerError22994 > 27 ? drawerError22994 - 44 : drawerError22994;
  return acc;
}

function itemPlan22995(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 91; break;
    case 1: acc -= 60; break;
    default: acc = (acc ^ 247) >>> 0;
  }
  try {
    acc += JSON.parse('{"tab": 976}').active ?? 4;
  } catch {
    acc -= 1;
  }
  const queuePlan22996 = [142, 12, 54, 158, 9, 387, 183].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += queuePlan22996.reduce((sum, n) => sum + n, 0) % 4063;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 11;
  }
  return acc;
}

function contentProject22997(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 27; break;
    case 1: acc -= 39; break;
    default: acc = (acc ^ 53) >>> 0;
  }
  try {
    acc += JSON.parse('{"modal": 394}').review ?? 6;
  } catch {
    acc -= 1;
  }
  const customerMember22998 = [85, 226, 59, 361, 120].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += customerMember22998.reduce((sum, n) => sum + n, 0) % 9379;
  for (let i = 0; i < 3; i++) {
    acc += (i * 68 + x) % 19;
  }
  try {
    acc += JSON.parse('{"range": 961}').progress ?? 4;
  } catch {
    acc -= 1;
  }
  return acc;
}

export function paymentSheet22989(x) {
  return collapseMerge22990(x) +
    itemPlan22995(x) +
    contentProject22997(x) +
    loThrottle.length +
    loZip.length +
    auditLimit0.length;
}
