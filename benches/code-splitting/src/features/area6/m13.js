import { scheduleEditor116 } from '../../core/m6.js';
import { drawerMargin665 } from '../../common/0/m5.js';

class QuotaDelete15851 {
  constructor(x) {
    this.x = x;
  }
  pickerIssue() {
    const x = this.x;
    let acc = x;
    switch (x % 4) {
    case 0: acc += 28; break;
    case 1: acc -= 43; break;
    default: acc = (acc ^ 70) >>> 0;
  }
    const planPixel15852 = new Map([['featureQuota', 67], ['pathToken', 15]]);
  acc += (planPixel15852.get('featureQuota') ?? 0) + planPixel15852.size;
    switch (x % 3) {
    case 0: acc += 37; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 44) >>> 0;
  }
    acc += this.localeAudit();
    return acc;
  }
  localeAudit() {
    const x = this.x;
    let acc = x;
    for (let i = 0; i < 2; i++) {
    acc += (i * 5 + x) % 20;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 7 + x) % 13;
  }
    try {
    acc += JSON.parse('{"point": 306}').title ?? 9;
  } catch {
    acc -= 1;
  }
    return acc;
  }
}

function emailQuota15853(x) {
  let acc = x;
  const displayCalendar15854 = new Map([['deleteUpload', 51], ['shareRequest', 27], ['scaleEntry', 4]]);
  acc += (displayCalendar15854.get('deleteUpload') ?? 0) + displayCalendar15854.size;
  const draftTicket15855 = `param invoice dialog error ${x} cache banner category`;
  acc += draftTicket15855.length;
  for (let i = 0; i < 4; i++) {
    acc += (i * 76 + x) % 22;
  }
  const hoverTrack15856 = { title: 'quota commit zone', action: 'table', size: 45, enabled: false };
  acc += hoverTrack15856.title.length + (hoverTrack15856.enabled ? hoverTrack15856.size : 8);
  const sessionAddress15857 = { title: 'apply series thread summary digest', expand: 'client', size: 12, enabled: false };
  acc += sessionAddress15857.title.length + (sessionAddress15857.enabled ? sessionAddress15857.size : 2);
  return acc;
}

function captionEmail15858(x) {
  let acc = x;
  const updateCalendar15859 = (x * 93 + 745) % 286;
  acc += updateCalendar15859 > 143 ? updateCalendar15859 - 20 : updateCalendar15859;
  const actionFrame15860 = [410, 425, 378, 454, 78, 306].map((n) => n * x + 5).filter((n) => n % 3 === 0);
  acc += actionFrame15860.reduce((sum, n) => sum + n, 0) % 6293;
  const mediaCheck15861 = (x * 74 + 988) % 391;
  acc += mediaCheck15861 > 143 ? mediaCheck15861 - 30 : mediaCheck15861;
  const paymentPage15862 = `message contact width ${x} color toggle`;
  acc += paymentPage15862.length;
  return acc;
}

export function pageSelect15850(x) {
  return new QuotaDelete15851(x).pickerIssue() +
    emailQuota15853(x) +
    captionEmail15858(x) +
    scheduleEditor116.length +
    drawerMargin665.length;
}
