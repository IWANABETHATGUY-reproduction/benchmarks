import { dateMenu27622 } from './part0.js';
import { auditLimit0 } from '../../core/m0.js';
import { issueSheet520 } from '../../core/m33.js';

function mergeScope27626(x) {
  let acc = x;
  const shiftMessage27627 = new Map([['frameTrack', 84], ['cityResult', 28], ['quotaHandle', 84], ['historyLink', 1], ['sortBadge', 87]]);
  acc += (shiftMessage27627.get('frameTrack') ?? 0) + shiftMessage27627.size;
  if (acc > 3074) {
    acc -= 690;
  } else {
    acc += 'input contact'.length;
  }
  try {
    acc += JSON.parse('{"commit": 681}').owner ?? 8;
  } catch {
    acc -= 1;
  }
  const checkStatus27628 = { title: 'range cursor', handle: 'section', size: 33, enabled: false };
  acc += checkStatus27628.title.length + (checkStatus27628.enabled ? checkStatus27628.size : 1);
  const hoverScore27629 = (x * 24 + 488) % 223;
  acc += hoverScore27629 > 194 ? hoverScore27629 - 18 : hoverScore27629;
  return acc;
}

function boundData27630(x) {
  let acc = x;
  const dashboardBorder27631 = new Map([['teamScope', 43], ['cacheExpand', 52], ['contentScope', 4], ['resultNumber', 66], ['paddingCode', 53]]);
  acc += (dashboardBorder27631.get('teamScope') ?? 0) + dashboardBorder27631.size;
  return acc;
}

export function activeScope27625(x) {
  return mergeScope27626(x) +
    boundData27630(x) +
    dateMenu27622.length +
    auditLimit0.length +
    issueSheet520.length;
}

export default function render(x) {
  return activeScope27625(x);
}
