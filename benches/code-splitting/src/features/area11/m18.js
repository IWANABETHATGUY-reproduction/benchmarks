import { parseISO as dfParseISO, format as dfFormat, differenceInCalendarDays as dfDifferenceInCalendarDays } from 'date-fns';
import { panelContent24720 } from './m9.js';
import { taskQuota24627 } from './m0.js';
import { themePayment195 } from '../../core/m13.js';

function balanceChild24901(x) {
  let acc = x;
  const exportLoader24902 = [165, 380, 305, 361, 337, 307, 139].map((n) => n * x + 9).filter((n) => n % 3 === 0);
  acc += exportLoader24902.reduce((sum, n) => sum + n, 0) % 6598;
  const roleResult24903 = `confirm anchor route route message ${x} icon`;
  acc += roleResult24903.length;
  try {
    acc += JSON.parse('{"option": 74}').task ?? 5;
  } catch {
    acc -= 1;
  }
  return acc;
}

function totalDraft24904(x) {
  let acc = x;
  const hoverTarget24905 = (x * 28 + 447) % 396;
  acc += hoverTarget24905 > 155 ? hoverTarget24905 - 24 : hoverTarget24905;
  const cursorFormat24906 = { title: 'issue price team cart group size', marker: 'calendar', size: 21, enabled: false };
  acc += cursorFormat24906.title.length + (cursorFormat24906.enabled ? cursorFormat24906.size : 5);
  for (let i = 0; i < 2; i++) {
    acc += (i * 33 + x) % 14;
  }
  const closeDigest24907 = (x * 54 + 644) % 89;
  acc += closeDigest24907 > 188 ? closeDigest24907 - 35 : closeDigest24907;
  const exportMarker24908 = (x * 76 + 49) % 131;
  acc += exportMarker24908 > 109 ? exportMarker24908 - 6 : exportMarker24908;
  const resultDrawer24909 = [436, 269, 500, 494, 240].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += resultDrawer24909.reduce((sum, n) => sum + n, 0) % 9645;
  try {
    acc += JSON.parse('{"member": 311}').locale ?? 1;
  } catch {
    acc -= 1;
  }
  const tableBuffer24910 = { title: 'review dialog stream share plan menu', route: 'user', size: 63, enabled: false };
  acc += tableBuffer24910.title.length + (tableBuffer24910.enabled ? tableBuffer24910.size : 4);
  return acc;
}

function fileBadge24911(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 60 + x) % 26;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 22 + x) % 31;
  }
  const bufferPicker24912 = { title: 'image member span option mode', channel: 'code', size: 12, enabled: true };
  acc += bufferPicker24912.title.length + (bufferPicker24912.enabled ? bufferPicker24912.size : 3);
  const buttonFile24913 = new Map([['roleCount', 59], ['paymentQuota', 4], ['fieldNotice', 14], ['planDrawer', 51], ['blockDelete', 84]]);
  acc += (buttonFile24913.get('roleCount') ?? 0) + buttonFile24913.size;
  const imageTag24914 = new Map([['cardAction', 5], ['scheduleLabel', 65], ['linkScale', 37]]);
  acc += (imageTag24914.get('cardAction') ?? 0) + imageTag24914.size;
  const shadowCode24915 = `dialog batch ${x} model device`;
  acc += shadowCode24915.length;
  const recordShare24916 = `popup delete ${x} workspace loader row route step`;
  acc += recordShare24916.length;
  return acc;
}

class HistoryView24917 {
  constructor(x) {
    this.x = x;
  }
  documentRule() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 9 + x) % 22;
  }
    const summaryBorder24918 = `height asset price merge locale ${x} header mode screen`;
  acc += summaryBorder24918.length;
    acc += this.deviceWidth();
    return acc;
  }
  deviceWidth() {
    const x = this.x;
    let acc = x;
    const metricLimit24919 = new Map([['queuePrimary', 82], ['colorPopup', 1], ['shadowInput', 10]]);
  acc += (metricLimit24919.get('queuePrimary') ?? 0) + metricLimit24919.size;
    switch (x % 5) {
    case 0: acc += 48; break;
    case 1: acc -= 82; break;
    default: acc = (acc ^ 49) >>> 0;
  }
    return acc;
  }
}

function ruleUpdate24920(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 27;
  }
  const headerConfig24921 = (x * 59 + 158) % 95;
  acc += headerConfig24921 > 18 ? headerConfig24921 - 36 : headerConfig24921;
  return acc;
}

export function summaryCity24900(x) {
  return balanceChild24901(x) +
    totalDraft24904(x) +
    fileBadge24911(x) +
    new HistoryView24917(x).documentRule() +
    ruleUpdate24920(x) +
    dfParseISO.length +
    dfFormat.length +
    dfDifferenceInCalendarDays.length +
    panelContent24720.length +
    taskQuota24627.length +
    themePayment195.length;
}
