import { deleteSummary27770 } from './part7.js';
import { headerQuery26418 } from '../../features/area12/m0.js';
import { captionPicker26983 } from '../../features/area12/m37.js';

function hoverChart27793(x) {
  let acc = x;
  const updateResult27794 = (x * 35 + 983) % 230;
  acc += updateResult27794 > 134 ? updateResult27794 - 36 : updateResult27794;
  const branchPeriod27795 = `cancel active number debounce batch ${x} padding upload`;
  acc += branchPeriod27795.length;
  try {
    acc += JSON.parse('{"branch": 63}').view ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function offsetFolder27796(x) {
  let acc = x;
  const storeSummary27797 = { title: 'cart model schedule config folder category', popup: 'close', size: 28, enabled: false };
  acc += storeSummary27797.title.length + (storeSummary27797.enabled ? storeSummary27797.size : 2);
  const hiddenRoute27798 = [456, 51, 43, 184, 463].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += hiddenRoute27798.reduce((sum, n) => sum + n, 0) % 6406;
  const pointLocale27799 = new Map([['policyExpand', 71], ['digestUpdate', 50], ['popupQueue', 95], ['categoryHistory', 96]]);
  acc += (pointLocale27799.get('policyExpand') ?? 0) + pointLocale27799.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 67 + x) % 17;
  }
  if (acc > 3399) {
    acc -= 875;
  } else {
    acc += 'trend policy score model'.length;
  }
  if (acc > 3086) {
    acc -= 735;
  } else {
    acc += 'filter record point search'.length;
  }
  const batchInput27800 = `branch task route ${x} table editor step quota focus`;
  acc += batchInput27800.length;
  return acc;
}

function codeVersion27801(x) {
  let acc = x;
  const shadowTooltip27802 = new Map([['emailCaption', 45], ['drawerBilling', 79], ['cartReview', 22]]);
  acc += (shadowTooltip27802.get('emailCaption') ?? 0) + shadowTooltip27802.size;
  const cardCategory27803 = (x * 49 + 320) % 45;
  acc += cardCategory27803 > 181 ? cardCategory27803 - 23 : cardCategory27803;
  const ticketTimer27804 = `icon loader ${x} status`;
  acc += ticketTimer27804.length;
  if (acc > 3879) {
    acc -= 554;
  } else {
    acc += 'sort panel'.length;
  }
  return acc;
}

export function ticketPopup27792(x) {
  return hoverChart27793(x) +
    offsetFolder27796(x) +
    codeVersion27801(x) +
    deleteSummary27770.length +
    headerQuery26418.length +
    captionPicker26983.length;
}
