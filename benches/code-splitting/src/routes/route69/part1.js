import { userSelect15504 } from './part2.js';
import { previewDocument14199 } from '../../features/area5/m14.js';
import { branchCell14019 } from '../../features/area5/m3.js';
import { primaryBlock958 } from '../../common/0/m25.js';
import { auditLimit0 } from '../../core/m0.js';

function vendorPopup15532(x) {
  let acc = x;
  const borderPicker15533 = new Map([['bufferCheck', 54], ['valueSource', 37], ['sourceDraft', 0]]);
  acc += (borderPicker15533.get('bufferCheck') ?? 0) + borderPicker15533.size;
  const monthHandle15534 = { title: 'account document', media: 'badge', size: 59, enabled: false };
  acc += monthHandle15534.title.length + (monthHandle15534.enabled ? monthHandle15534.size : 7);
  const paddingTemplate15535 = new Map([['screenOwner', 50], ['columnMerge', 84], ['localeCluster', 47]]);
  acc += (paddingTemplate15535.get('screenOwner') ?? 0) + paddingTemplate15535.size;
  return acc;
}

function ownerZone15536(x) {
  let acc = x;
  const tagCode15537 = { title: 'lookup version', setting: 'dashboard', size: 8, enabled: true };
  acc += tagCode15537.title.length + (tagCode15537.enabled ? tagCode15537.size : 3);
  const ruleCalendar15538 = { title: 'trend region rate primary', caption: 'category', size: 12, enabled: false };
  acc += ruleCalendar15538.title.length + (ruleCalendar15538.enabled ? ruleCalendar15538.size : 8);
  const metricTitle15539 = { title: 'action invoice item title search target', view: 'timer', size: 62, enabled: true };
  acc += metricTitle15539.title.length + (metricTitle15539.enabled ? metricTitle15539.size : 8);
  const groupComment15540 = [184, 463, 468].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += groupComment15540.reduce((sum, n) => sum + n, 0) % 9007;
  if (acc > 2783) {
    acc -= 331;
  } else {
    acc += 'theme'.length;
  }
  const templateCount15541 = [290, 177, 423, 474, 470, 126, 203].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += templateCount15541.reduce((sum, n) => sum + n, 0) % 5365;
  return acc;
}

function loaderHandle15542(x) {
  let acc = x;
  const cacheDisplay15543 = new Map([['handleEmail', 96], ['offsetFrame', 78], ['sessionRow', 47], ['domainFile', 82], ['calendarSize', 89]]);
  acc += (cacheDisplay15543.get('handleEmail') ?? 0) + cacheDisplay15543.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 26 + x) % 9;
  }
  try {
    acc += JSON.parse('{"width": 248}').amount ?? 7;
  } catch {
    acc -= 1;
  }
  const spanFooter15544 = [40, 258, 323, 69, 166, 251, 400, 490].map((n) => n * x + 7).filter((n) => n % 3 === 0);
  acc += spanFooter15544.reduce((sum, n) => sum + n, 0) % 3322;
  const quotaPicker15545 = new Map([['invoiceTrack', 66], ['ticketSort', 94], ['shadowComment', 97]]);
  acc += (quotaPicker15545.get('invoiceTrack') ?? 0) + quotaPicker15545.size;
  for (let i = 0; i < 3; i++) {
    acc += (i * 60 + x) % 9;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 8 + x) % 27;
  }
  return acc;
}

function messagePicker15546(x) {
  let acc = x;
  const resultDisplay15547 = [461, 220, 80, 218, 77, 295].map((n) => n * x + 7).filter((n) => n % 2 === 0);
  acc += resultDisplay15547.reduce((sum, n) => sum + n, 0) % 5818;
  return acc;
}

export function countAsset15531(x) {
  return vendorPopup15532(x) +
    ownerZone15536(x) +
    loaderHandle15542(x) +
    messagePicker15546(x) +
    userSelect15504.length +
    previewDocument14199.length +
    branchCell14019.length +
    primaryBlock958.length +
    auditLimit0.length;
}
