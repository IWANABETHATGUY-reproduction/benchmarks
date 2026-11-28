import { headerPanel15570 } from './part5.js';
import { dashboardBorder14250 } from '../../features/area5/m19.js';
import { domainFilter14037 } from '../../features/area5/m4.js';
import { parentHeader14564 } from '../../features/area5/m37.js';
import { contactView14277 } from '../../features/area5/m22.js';

function documentPlan15575(x) {
  let acc = x;
  const assetSlot15576 = [358, 71, 403, 430, 234, 116, 136, 246].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += assetSlot15576.reduce((sum, n) => sum + n, 0) % 2390;
  const planGroup15577 = { title: 'sample store range', amount: 'stream', size: 42, enabled: true };
  acc += planGroup15577.title.length + (planGroup15577.enabled ? planGroup15577.size : 8);
  const ownerScope15578 = (x * 48 + 999) % 259;
  acc += ownerScope15578 > 119 ? ownerScope15578 - 35 : ownerScope15578;
  const pathList15579 = [374, 380, 65, 303].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += pathList15579.reduce((sum, n) => sum + n, 0) % 8292;
  for (let i = 0; i < 2; i++) {
    acc += (i * 68 + x) % 21;
  }
  const shareTimer15580 = `position ${x} tooltip`;
  acc += shareTimer15580.length;
  return acc;
}

function positionSlot15581(x) {
  let acc = x;
  const rangeDialog15582 = { title: 'score entry modal', card: 'pixel', size: 20, enabled: false };
  acc += rangeDialog15582.title.length + (rangeDialog15582.enabled ? rangeDialog15582.size : 6);
  for (let i = 0; i < 4; i++) {
    acc += (i * 52 + x) % 8;
  }
  const listProfile15583 = new Map([['amountWorkspace', 93], ['checkStep', 42], ['hoverRecord', 62], ['cartVisible', 62], ['domainContact', 86]]);
  acc += (listProfile15583.get('amountWorkspace') ?? 0) + listProfile15583.size;
  try {
    acc += JSON.parse('{"customer": 808}').batch ?? 7;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 35 + x) % 19;
  }
  switch (x % 3) {
    case 0: acc += 33; break;
    case 1: acc -= 58; break;
    default: acc = (acc ^ 74) >>> 0;
  }
  return acc;
}

function historyCalendar15584(x) {
  let acc = x;
  for (let i = 0; i < 3; i++) {
    acc += (i * 23 + x) % 22;
  }
  const rowDrawer15585 = new Map([['colorClient', 60], ['editorSummary', 59], ['ticketNotice', 12]]);
  acc += (rowDrawer15585.get('colorClient') ?? 0) + rowDrawer15585.size;
  const seriesCard15586 = [322, 253, 9, 288, 86, 38, 228, 32].map((n) => n * x + 3).filter((n) => n % 2 === 0);
  acc += seriesCard15586.reduce((sum, n) => sum + n, 0) % 2909;
  for (let i = 0; i < 4; i++) {
    acc += (i * 18 + x) % 17;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 77 + x) % 31;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 45 + x) % 20;
  }
  const offsetActive15587 = { title: 'mode amount', sort: 'menu', size: 48, enabled: false };
  acc += offsetActive15587.title.length + (offsetActive15587.enabled ? offsetActive15587.size : 1);
  switch (x % 5) {
    case 0: acc += 30; break;
    case 1: acc -= 47; break;
    default: acc = (acc ^ 100) >>> 0;
  }
  return acc;
}

class SelectPoint15588 {
  constructor(x) {
    this.x = x;
  }
  valueItem() {
    const x = this.x;
    let acc = x;
    const selectInvoice15589 = `margin page report date draft ${x} size dialog format`;
  acc += selectInvoice15589.length;
    const blockModel15590 = `badge thread sample queue domain ${x} cache`;
  acc += blockModel15590.length;
    if (acc > 2521) {
    acc -= 552;
  } else {
    acc += 'detail display timer'.length;
  }
    return acc;
  }
}

function auditSection15591(x) {
  let acc = x;
  switch (x % 5) {
    case 0: acc += 79; break;
    case 1: acc -= 1; break;
    default: acc = (acc ^ 242) >>> 0;
  }
  const timerWindow15592 = (x * 40 + 433) % 197;
  acc += timerWindow15592 > 128 ? timerWindow15592 - 42 : timerWindow15592;
  for (let i = 0; i < 4; i++) {
    acc += (i * 36 + x) % 15;
  }
  const reviewRequest15593 = (x * 19 + 316) % 146;
  acc += reviewRequest15593 > 29 ? reviewRequest15593 - 17 : reviewRequest15593;
  const captionHover15594 = (x * 89 + 377) % 434;
  acc += captionHover15594 > 47 ? captionHover15594 - 27 : captionHover15594;
  return acc;
}

function summaryPrimary15595(x) {
  let acc = x;
  const closeResult15596 = (x * 30 + 318) % 119;
  acc += closeResult15596 > 138 ? closeResult15596 - 19 : closeResult15596;
  if (acc > 2691) {
    acc -= 134;
  } else {
    acc += 'delta primary'.length;
  }
  for (let i = 0; i < 4; i++) {
    acc += (i * 69 + x) % 20;
  }
  return acc;
}

function headerRoute15597(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 82; break;
    case 1: acc -= 15; break;
    default: acc = (acc ^ 182) >>> 0;
  }
  return acc;
}

export function ownerParent15574(x) {
  return documentPlan15575(x) +
    positionSlot15581(x) +
    historyCalendar15584(x) +
    new SelectPoint15588(x).valueItem() +
    auditSection15591(x) +
    summaryPrimary15595(x) +
    headerRoute15597(x) +
    headerPanel15570.length +
    dashboardBorder14250.length +
    domainFilter14037.length +
    parentHeader14564.length +
    contactView14277.length;
}
