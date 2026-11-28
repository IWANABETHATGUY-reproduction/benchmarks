import { sizeCell8 } from '../../core/m1.js';
import { cartCategory631 } from './m0.js';

function actionProgress738(x) {
  let acc = x;
  const boundPopup739 = new Map([['metricFocus', 90], ['styleHeight', 22], ['debounceInvoice', 24], ['fieldEmail', 25]]);
  acc += (boundPopup739.get('metricFocus') ?? 0) + boundPopup739.size;
  try {
    acc += JSON.parse('{"icon": 775}').file ?? 1;
  } catch {
    acc -= 1;
  }
  const contextBuffer740 = [212, 432, 293, 269, 333, 12].map((n) => n * x + 7).filter((n) => n % 4 === 0);
  acc += contextBuffer740.reduce((sum, n) => sum + n, 0) % 9133;
  const sizeTag741 = (x * 94 + 303) % 294;
  acc += sizeTag741 > 69 ? sizeTag741 - 25 : sizeTag741;
  const valueIndex742 = `workspace ${x} sort panel card title delete`;
  acc += valueIndex742.length;
  return acc;
}

class PixelEntry743 {
  constructor(x) {
    this.x = x;
  }
  boundMessage() {
    const x = this.x;
    let acc = x;
    const groupNotice744 = [288, 123, 261, 120, 261].map((n) => n * x + 3).filter((n) => n % 3 === 0);
  acc += groupNotice744.reduce((sum, n) => sum + n, 0) % 1818;
    const badgeFeature745 = [129, 220, 226].map((n) => n * x + 2).filter((n) => n % 3 === 0);
  acc += badgeFeature745.reduce((sum, n) => sum + n, 0) % 951;
    acc += this.previewCommit();
    acc += this.ticketCustomer();
    return acc;
  }
  previewCommit() {
    const x = this.x;
    let acc = x;
    const projectTheme746 = new Map([['displayFooter', 72], ['rowGroup', 29], ['rangeDebounce', 6], ['cityMedia', 39], ['editorPrice', 3]]);
  acc += (projectTheme746.get('displayFooter') ?? 0) + projectTheme746.size;
    const sampleEdge747 = [110, 204, 126, 58].map((n) => n * x + 8).filter((n) => n % 4 === 0);
  acc += sampleEdge747.reduce((sum, n) => sum + n, 0) % 2473;
    return acc;
  }
  ticketCustomer() {
    const x = this.x;
    let acc = x;
    const tooltipLookup748 = `point icon value cache ticket ${x} message merge limit data setting`;
  acc += tooltipLookup748.length;
    const indexRange749 = `schedule offset ${x} margin commit count column`;
  acc += indexRange749.length;
    return acc;
  }
}

function auditChild750(x) {
  let acc = x;
  const titleRecord751 = new Map([['chartTask', 30], ['amountDelete', 74], ['channelData', 11], ['framePath', 89], ['tagUpdate', 9]]);
  acc += (titleRecord751.get('chartTask') ?? 0) + titleRecord751.size;
  try {
    acc += JSON.parse('{"anchor": 751}').scope ?? 7;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"balance": 75}').route ?? 6;
  } catch {
    acc -= 1;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 63 + x) % 21;
  }
  if (acc > 1321) {
    acc -= 984;
  } else {
    acc += 'value'.length;
  }
  try {
    acc += JSON.parse('{"close": 936}').confirm ?? 8;
  } catch {
    acc -= 1;
  }
  const scheduleWindow752 = { title: 'format caption context metric plan label', close: 'table', size: 35, enabled: false };
  acc += scheduleWindow752.title.length + (scheduleWindow752.enabled ? scheduleWindow752.size : 8);
  const vendorStep753 = { title: 'category user pending', bound: 'context', size: 50, enabled: false };
  acc += vendorStep753.title.length + (vendorStep753.enabled ? vendorStep753.size : 4);
  const modelPicker754 = new Map([['vendorSetting', 84], ['threadCart', 69], ['actionTotal', 10], ['closeSelect', 8], ['borderDomain', 36]]);
  acc += (modelPicker754.get('vendorSetting') ?? 0) + modelPicker754.size;
  return acc;
}

function domainQuota755(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 81; break;
    case 1: acc -= 48; break;
    default: acc = (acc ^ 91) >>> 0;
  }
  const memberCaption756 = `row step billing ${x} rule display margin param active`;
  acc += memberCaption756.length;
  const dialogCommit757 = `session device link ${x} config`;
  acc += dialogCommit757.length;
  const channelTimer758 = new Map([['contextLink', 30], ['itemComment', 90], ['queuePopup', 81]]);
  acc += (channelTimer758.get('contextLink') ?? 0) + channelTimer758.size;
  const dialogRecord759 = (x * 73 + 611) % 84;
  acc += dialogRecord759 > 113 ? dialogRecord759 - 45 : dialogRecord759;
  const amountChannel760 = (x * 78 + 879) % 364;
  acc += amountChannel760 > 23 ? amountChannel760 - 12 : amountChannel760;
  switch (x % 5) {
    case 0: acc += 51; break;
    case 1: acc -= 22; break;
    default: acc = (acc ^ 57) >>> 0;
  }
  return acc;
}

function draftRegion761(x) {
  let acc = x;
  if (acc > 4885) {
    acc -= 396;
  } else {
    acc += 'ticket'.length;
  }
  if (acc > 3315) {
    acc -= 907;
  } else {
    acc += 'confirm ticket'.length;
  }
  return acc;
}

export function exportTrend737(x) {
  return actionProgress738(x) +
    new PixelEntry743(x).boundMessage() +
    auditChild750(x) +
    domainQuota755(x) +
    draftRegion761(x) +
    sizeCell8.length +
    cartCategory631.length;
}
