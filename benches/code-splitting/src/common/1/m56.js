import { auditLimit0 } from '../../core/m0.js';
import { sampleHeader549 } from '../../core/m35.js';

class DomainComment1362 {
  constructor(x) {
    this.x = x;
  }
  modeAmount() {
    const x = this.x;
    let acc = x;
    const cityStyle1363 = [52, 175, 167, 246, 268].map((n) => n * x + 9).filter((n) => n % 5 === 0);
  acc += cityStyle1363.reduce((sum, n) => sum + n, 0) % 4499;
    const footerIcon1364 = new Map([['edgeBound', 48], ['noticeField', 5], ['modalLabel', 42], ['timerUpload', 95]]);
  acc += (footerIcon1364.get('edgeBound') ?? 0) + footerIcon1364.size;
    acc += this.calendarPage();
    acc += this.pointDetail();
    return acc;
  }
  calendarPage() {
    const x = this.x;
    let acc = x;
    const resultCard1365 = { title: 'position support branch frame address notice', update: 'action', size: 23, enabled: true };
  acc += resultCard1365.title.length + (resultCard1365.enabled ? resultCard1365.size : 6);
    try {
    acc += JSON.parse('{"padding": 237}').owner ?? 8;
  } catch {
    acc -= 1;
  }
    return acc;
  }
  pointDetail() {
    const x = this.x;
    let acc = x;
    if (acc > 422) {
    acc -= 816;
  } else {
    acc += 'option debounce schedule'.length;
  }
    for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 30;
  }
    return acc;
  }
}

class TooltipPlan1366 {
  constructor(x) {
    this.x = x;
  }
  sessionVendor() {
    const x = this.x;
    let acc = x;
    const memberPopup1367 = new Map([['inputTab', 15], ['sheetContent', 48], ['issueReport', 93], ['screenSheet', 31], ['widthFormat', 10]]);
  acc += (memberPopup1367.get('inputTab') ?? 0) + memberPopup1367.size;
    const slotSearch1368 = [326, 243, 126, 476, 261, 212].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += slotSearch1368.reduce((sum, n) => sum + n, 0) % 6246;
    if (acc > 1061) {
    acc -= 782;
  } else {
    acc += 'account role title setting'.length;
  }
    const widthCode1369 = (x * 59 + 271) % 19;
  acc += widthCode1369 > 70 ? widthCode1369 - 27 : widthCode1369;
    const categoryTheme1370 = { title: 'client schedule search', total: 'number', size: 30, enabled: false };
  acc += categoryTheme1370.title.length + (categoryTheme1370.enabled ? categoryTheme1370.size : 4);
    const categoryUser1371 = { title: 'context step parent index', point: 'span', size: 46, enabled: true };
  acc += categoryUser1371.title.length + (categoryUser1371.enabled ? categoryUser1371.size : 9);
    switch (x % 5) {
    case 0: acc += 77; break;
    case 1: acc -= 17; break;
    default: acc = (acc ^ 229) >>> 0;
  }
    switch (x % 4) {
    case 0: acc += 1; break;
    case 1: acc -= 80; break;
    default: acc = (acc ^ 232) >>> 0;
  }
    return acc;
  }
}

export function messageProfile1361(x) {
  return new DomainComment1362(x).modeAmount() +
    new TooltipPlan1366(x).sessionVendor() +
    auditLimit0.length +
    sampleHeader549.length;
}
