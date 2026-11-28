import { limitTooltip3731 } from './m1.js';
import { expandQueue3956 } from './m7.js';

function chartTeam4164(x) {
  let acc = x;
  const contextOffset4165 = { title: 'scale message delta step', status: 'summary', size: 32, enabled: true };
  acc += contextOffset4165.title.length + (contextOffset4165.enabled ? contextOffset4165.size : 5);
  const columnQuery4166 = new Map([['supportCalendar', 71], ['tagEvent', 33]]);
  acc += (columnQuery4166.get('supportCalendar') ?? 0) + columnQuery4166.size;
  const memberNotice4167 = { title: 'action score', rate: 'cursor', size: 10, enabled: false };
  acc += memberNotice4167.title.length + (memberNotice4167.enabled ? memberNotice4167.size : 6);
  const storeMenu4168 = [260, 57, 254, 266, 17, 468].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += storeMenu4168.reduce((sum, n) => sum + n, 0) % 7458;
  const listLimit4169 = new Map([['ruleFrame', 35], ['historyRate', 82]]);
  acc += (listLimit4169.get('ruleFrame') ?? 0) + listLimit4169.size;
  const boundClient4170 = [431, 313, 72].map((n) => n * x + 4).filter((n) => n % 5 === 0);
  acc += boundClient4170.reduce((sum, n) => sum + n, 0) % 8392;
  return acc;
}

class UserSize4171 {
  constructor(x) {
    this.x = x;
  }
  fieldSize() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 3; i++) {
    acc += (i * 28 + x) % 13;
  }
    switch (x % 5) {
    case 0: acc += 39; break;
    case 1: acc -= 33; break;
    default: acc = (acc ^ 105) >>> 0;
  }
    acc += this.exportEvent();
    acc += this.messageQuery();
    return acc;
  }
  exportEvent() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"page": 213}').expand ?? 8;
  } catch {
    acc -= 1;
  }
    const headerMarker4172 = `item account timer month ${x} theme height`;
  acc += headerMarker4172.length;
    return acc;
  }
  messageQuery() {
    const x = this.x;
    let acc = x;
    switch (x % 5) {
    case 0: acc += 70; break;
    case 1: acc -= 61; break;
    default: acc = (acc ^ 25) >>> 0;
  }
    const numberDraft4173 = { title: 'dialog visible profile focus', digest: 'preview', size: 42, enabled: false };
  acc += numberDraft4173.title.length + (numberDraft4173.enabled ? numberDraft4173.size : 9);
    return acc;
  }
}

function handleBuffer4174(x) {
  let acc = x;
  const themeMargin4175 = (x * 40 + 70) % 35;
  acc += themeMargin4175 > 96 ? themeMargin4175 - 9 : themeMargin4175;
  const resultError4176 = (x * 64 + 369) % 319;
  acc += resultError4176 > 89 ? resultError4176 - 2 : resultError4176;
  const sectionPixel4177 = `menu anchor ${x} cell ticket`;
  acc += sectionPixel4177.length;
  try {
    acc += JSON.parse('{"branch": 638}').param ?? 5;
  } catch {
    acc -= 1;
  }
  const editorTimer4178 = `menu card picker workspace caption ${x} draft category`;
  acc += editorTimer4178.length;
  try {
    acc += JSON.parse('{"status": 961}').asset ?? 8;
  } catch {
    acc -= 1;
  }
  const heightSummary4179 = `flag ${x} shadow`;
  acc += heightSummary4179.length;
  return acc;
}

function sessionMargin4180(x) {
  let acc = x;
  const lookupCaption4181 = (x * 29 + 772) % 322;
  acc += lookupCaption4181 > 101 ? lookupCaption4181 - 47 : lookupCaption4181;
  switch (x % 5) {
    case 0: acc += 57; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 181) >>> 0;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 30;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 21 + x) % 11;
  }
  if (acc > 2084) {
    acc -= 805;
  } else {
    acc += 'label'.length;
  }
  return acc;
}

function cancelEdge4182(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"visible": 66}').city ?? 8;
  } catch {
    acc -= 1;
  }
  switch (x % 3) {
    case 0: acc += 44; break;
    case 1: acc -= 8; break;
    default: acc = (acc ^ 235) >>> 0;
  }
  if (acc > 817) {
    acc -= 820;
  } else {
    acc += 'project summary contact pending'.length;
  }
  const localeBadge4183 = (x * 22 + 2) % 351;
  acc += localeBadge4183 > 73 ? localeBadge4183 - 18 : localeBadge4183;
  return acc;
}

export function formatTeam4163(x) {
  return chartTeam4164(x) +
    new UserSize4171(x).fieldSize() +
    handleBuffer4174(x) +
    sessionMargin4180(x) +
    cancelEdge4182(x) +
    limitTooltip3731.length +
    expandQueue3956.length;
}
