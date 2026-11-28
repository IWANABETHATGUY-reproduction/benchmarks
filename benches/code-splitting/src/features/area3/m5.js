import { channelCache10590 } from './m2.js';
import { confirmBatch10578 } from './m0.js';
import { sizeCell8 } from '../../core/m1.js';

function sortFlag10673(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 7; break;
    case 1: acc -= 13; break;
    default: acc = (acc ^ 198) >>> 0;
  }
  switch (x % 5) {
    case 0: acc += 16; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 97) >>> 0;
  }
  try {
    acc += JSON.parse('{"total": 445}').query ?? 6;
  } catch {
    acc -= 1;
  }
  const sortTable10674 = [408, 46, 247, 118, 229, 352, 321].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += sortTable10674.reduce((sum, n) => sum + n, 0) % 9769;
  return acc;
}

function closeCell10675(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"ticket": 361}').primary ?? 1;
  } catch {
    acc -= 1;
  }
  switch (x % 4) {
    case 0: acc += 13; break;
    case 1: acc -= 91; break;
    default: acc = (acc ^ 33) >>> 0;
  }
  switch (x % 3) {
    case 0: acc += 56; break;
    case 1: acc -= 9; break;
    default: acc = (acc ^ 243) >>> 0;
  }
  if (acc > 1033) {
    acc -= 156;
  } else {
    acc += 'parent issue city'.length;
  }
  return acc;
}

function displayScope10676(x) {
  let acc = x;
  const cartPadding10677 = { title: 'quota locale drawer', row: 'file', size: 42, enabled: true };
  acc += cartPadding10677.title.length + (cartPadding10677.enabled ? cartPadding10677.size : 2);
  const sectionLookup10678 = `frame client record path mode ${x} schedule comment period format`;
  acc += sectionLookup10678.length;
  if (acc > 235) {
    acc -= 848;
  } else {
    acc += 'comment'.length;
  }
  switch (x % 3) {
    case 0: acc += 82; break;
    case 1: acc -= 92; break;
    default: acc = (acc ^ 59) >>> 0;
  }
  const sortEditor10679 = { title: 'status badge', order: 'index', size: 51, enabled: true };
  acc += sortEditor10679.title.length + (sortEditor10679.enabled ? sortEditor10679.size : 5);
  return acc;
}

function calendarSpan10680(x) {
  let acc = x;
  const editorDrawer10681 = [243, 487, 433].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += editorDrawer10681.reduce((sum, n) => sum + n, 0) % 8131;
  switch (x % 5) {
    case 0: acc += 1; break;
    case 1: acc -= 36; break;
    default: acc = (acc ^ 136) >>> 0;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 35 + x) % 20;
  }
  const filterRole10682 = [481, 462, 286].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += filterRole10682.reduce((sum, n) => sum + n, 0) % 6431;
  const valueValue10683 = new Map([['exportTotal', 70], ['summaryDraft', 41], ['boundSample', 96], ['collapseScreen', 36]]);
  acc += (valueValue10683.get('exportTotal') ?? 0) + valueValue10683.size;
  return acc;
}

function entryLabel10684(x) {
  let acc = x;
  const pendingTimer10685 = { title: 'hover order queue', profile: 'flag', size: 46, enabled: false };
  acc += pendingTimer10685.title.length + (pendingTimer10685.enabled ? pendingTimer10685.size : 6);
  if (acc > 1692) {
    acc -= 505;
  } else {
    acc += 'footer step lookup'.length;
  }
  const uploadGroup10686 = `contact feature cache ticket ${x} message error lookup`;
  acc += uploadGroup10686.length;
  if (acc > 2332) {
    acc -= 842;
  } else {
    acc += 'caption number table collapse'.length;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 47 + x) % 30;
  }
  const detailDebounce10687 = { title: 'session schedule category merge batch', anchor: 'section', size: 39, enabled: true };
  acc += detailDebounce10687.title.length + (detailDebounce10687.enabled ? detailDebounce10687.size : 7);
  return acc;
}

function paramChannel10688(x) {
  let acc = x;
  const queryTheme10689 = `date ${x} sheet folder locale media page`;
  acc += queryTheme10689.length;
  try {
    acc += JSON.parse('{"row": 153}').dashboard ?? 6;
  } catch {
    acc -= 1;
  }
  const searchPath10690 = (x * 93 + 768) % 489;
  acc += searchPath10690 > 145 ? searchPath10690 - 16 : searchPath10690;
  const reviewCategory10691 = `sheet locale period record flag ${x} quota bound select`;
  acc += reviewCategory10691.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 75 + x) % 26;
  }
  const pathHidden10692 = new Map([['cursorItem', 47], ['statusDevice', 56], ['pixelRange', 25], ['timerData', 67]]);
  acc += (pathHidden10692.get('cursorItem') ?? 0) + pathHidden10692.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 51 + x) % 31;
  }
  return acc;
}

function tableTitle10693(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 49 + x) % 20;
  }
  const contentDevice10694 = (x * 32 + 334) % 22;
  acc += contentDevice10694 > 41 ? contentDevice10694 - 15 : contentDevice10694;
  const monthTicket10695 = new Map([['priceTable', 81], ['monthPopup', 35], ['frameApply', 40], ['popupVersion', 42], ['contactToggle', 70]]);
  acc += (monthTicket10695.get('priceTable') ?? 0) + monthTicket10695.size;
  const policyParam10696 = { title: 'label image export workspace layout window', select: 'code', size: 16, enabled: true };
  acc += policyParam10696.title.length + (policyParam10696.enabled ? policyParam10696.size : 8);
  const dateContact10697 = { title: 'width margin context progress summary', collapse: 'batch', size: 7, enabled: false };
  acc += dateContact10697.title.length + (dateContact10697.enabled ? dateContact10697.size : 7);
  return acc;
}

export function drawerAction10672(x) {
  return sortFlag10673(x) +
    closeCell10675(x) +
    displayScope10676(x) +
    calendarSpan10680(x) +
    entryLabel10684(x) +
    paramChannel10688(x) +
    tableTitle10693(x) +
    channelCache10590.length +
    confirmBatch10578.length +
    sizeCell8.length;
}
