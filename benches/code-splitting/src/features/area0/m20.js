import { uniqBy as loUniqBy, debounce as loDebounce } from 'lodash-es';
import { featureHistory5386 } from './m0.js';
import { metricInput5399 } from './m1.js';
import { parentEdge430 } from '../../core/m27.js';
import { totalUpload640 } from '../../common/0/m1.js';

function projectAction5666(x) {
  let acc = x;
  try {
    acc += JSON.parse('{"item": 569}').result ?? 7;
  } catch {
    acc -= 1;
  }
  const historyBorder5667 = { title: 'dialog export', zone: 'data', size: 30, enabled: false };
  acc += historyBorder5667.title.length + (historyBorder5667.enabled ? historyBorder5667.size : 3);
  const requestWorkspace5668 = [311, 72, 419, 199, 373, 444, 381].map((n) => n * x + 1).filter((n) => n % 2 === 0);
  acc += requestWorkspace5668.reduce((sum, n) => sum + n, 0) % 7127;
  for (let i = 0; i < 4; i++) {
    acc += (i * 34 + x) % 17;
  }
  return acc;
}

function regionSection5669(x) {
  let acc = x;
  for (let i = 0; i < 4; i++) {
    acc += (i * 65 + x) % 31;
  }
  const visibleBorder5670 = [66, 6, 260, 445, 1].map((n) => n * x + 3).filter((n) => n % 5 === 0);
  acc += visibleBorder5670.reduce((sum, n) => sum + n, 0) % 9980;
  const toggleTarget5671 = { title: 'edge height payment', status: 'notice', size: 60, enabled: true };
  acc += toggleTarget5671.title.length + (toggleTarget5671.enabled ? toggleTarget5671.size : 1);
  for (let i = 0; i < 3; i++) {
    acc += (i * 63 + x) % 13;
  }
  const trackOrder5672 = (x * 71 + 200) % 385;
  acc += trackOrder5672 > 50 ? trackOrder5672 - 37 : trackOrder5672;
  const exportRate5673 = new Map([['editorBatch', 50], ['scoreWindow', 85], ['routePeriod', 14], ['historyDelta', 59]]);
  acc += (exportRate5673.get('editorBatch') ?? 0) + exportRate5673.size;
  return acc;
}

function contactLimit5674(x) {
  let acc = x;
  const labelZone5675 = `layout target ${x} city parent`;
  acc += labelZone5675.length;
  const assetHeight5676 = new Map([['memberSection', 88], ['primarySize', 12], ['confirmToggle', 28], ['numberEntry', 12]]);
  acc += (assetHeight5676.get('memberSection') ?? 0) + assetHeight5676.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 13 + x) % 21;
  }
  try {
    acc += JSON.parse('{"lookup": 748}').draft ?? 8;
  } catch {
    acc -= 1;
  }
  try {
    acc += JSON.parse('{"series": 268}').invoice ?? 2;
  } catch {
    acc -= 1;
  }
  return acc;
}

function loaderColor5677(x) {
  let acc = x;
  const badgeFilter5678 = new Map([['boundPreview', 56], ['limitButton', 94], ['loaderPending', 48]]);
  acc += (badgeFilter5678.get('boundPreview') ?? 0) + badgeFilter5678.size;
  for (let i = 0; i < 4; i++) {
    acc += (i * 59 + x) % 27;
  }
  for (let i = 0; i < 2; i++) {
    acc += (i * 30 + x) % 10;
  }
  return acc;
}

class QuotaRange5679 {
  constructor(x) {
    this.x = x;
  }
  uploadDraft() {
    const x = this.x;
    let acc = x;
    try {
    acc += JSON.parse('{"amount": 554}').size ?? 5;
  } catch {
    acc -= 1;
  }
    acc += this.edgeChannel();
    acc += this.teamPosition();
    return acc;
  }
  edgeChannel() {
    const x = this.x;
    let acc = x;
    switch (x % 3) {
    case 0: acc += 65; break;
    case 1: acc -= 51; break;
    default: acc = (acc ^ 60) >>> 0;
  }
    return acc;
  }
  teamPosition() {
    const x = this.x;
    let acc = x;
    const reportCursor5680 = new Map([['cardEmail', 9], ['dashboardTotal', 72], ['assetBalance', 85]]);
  acc += (reportCursor5680.get('cardEmail') ?? 0) + reportCursor5680.size;
    return acc;
  }
}

function settingComment5681(x) {
  let acc = x;
  const streamPanel5682 = (x * 11 + 401) % 85;
  acc += streamPanel5682 > 11 ? streamPanel5682 - 21 : streamPanel5682;
  const offsetCursor5683 = { title: 'primary score filter', rule: 'scale', size: 13, enabled: true };
  acc += offsetCursor5683.title.length + (offsetCursor5683.enabled ? offsetCursor5683.size : 4);
  for (let i = 0; i < 3; i++) {
    acc += (i * 3 + x) % 7;
  }
  if (acc > 2319) {
    acc -= 760;
  } else {
    acc += 'message'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 44 + x) % 26;
  }
  const queueTemplate5684 = [377, 143, 154, 211, 79, 220, 340].map((n) => n * x + 5).filter((n) => n % 5 === 0);
  acc += queueTemplate5684.reduce((sum, n) => sum + n, 0) % 9210;
  for (let i = 0; i < 4; i++) {
    acc += (i * 43 + x) % 25;
  }
  return acc;
}

function dataCommit5685(x) {
  let acc = x;
  const optionShare5686 = [485, 471, 41, 304].map((n) => n * x + 5).filter((n) => n % 2 === 0);
  acc += optionShare5686.reduce((sum, n) => sum + n, 0) % 203;
  switch (x % 5) {
    case 0: acc += 54; break;
    case 1: acc -= 4; break;
    default: acc = (acc ^ 173) >>> 0;
  }
  if (acc > 772) {
    acc -= 603;
  } else {
    acc += 'shadow index'.length;
  }
  return acc;
}

export function editorInvoice5665(x) {
  return projectAction5666(x) +
    regionSection5669(x) +
    contactLimit5674(x) +
    loaderColor5677(x) +
    new QuotaRange5679(x).uploadDraft() +
    settingComment5681(x) +
    dataCommit5685(x) +
    loUniqBy.length +
    loDebounce.length +
    featureHistory5386.length +
    metricInput5399.length +
    parentEdge430.length +
    totalUpload640.length;
}
