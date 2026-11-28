import { loaderHidden9736 } from './part1.js';
import { tagStore8868 } from '../../features/area2/m0.js';
import { bannerSeries8970 } from '../../features/area2/m4.js';
import { tabDevice9011 } from '../../features/area2/m7.js';
import { rowContext254 } from '../../core/m15.js';

function ticketIssue9756(x) {
  let acc = x;
  const calendarEmail9757 = [162, 142, 475, 295, 53, 111].map((n) => n * x + 9).filter((n) => n % 2 === 0);
  acc += calendarEmail9757.reduce((sum, n) => sum + n, 0) % 7022;
  if (acc > 2508) {
    acc -= 729;
  } else {
    acc += 'report drawer loader sort'.length;
  }
  const labelReport9758 = [103, 184, 59].map((n) => n * x + 6).filter((n) => n % 4 === 0);
  acc += labelReport9758.reduce((sum, n) => sum + n, 0) % 1247;
  return acc;
}

function teamCache9759(x) {
  let acc = x;
  switch (x % 3) {
    case 0: acc += 64; break;
    case 1: acc -= 98; break;
    default: acc = (acc ^ 37) >>> 0;
  }
  try {
    acc += JSON.parse('{"city": 772}').point ?? 9;
  } catch {
    acc -= 1;
  }
  const clusterNumber9760 = new Map([['childShare', 2], ['scaleDigest', 46]]);
  acc += (clusterNumber9760.get('childShare') ?? 0) + clusterNumber9760.size;
  return acc;
}

function teamBlock9761(x) {
  let acc = x;
  switch (x % 4) {
    case 0: acc += 39; break;
    case 1: acc -= 24; break;
    default: acc = (acc ^ 193) >>> 0;
  }
  if (acc > 1404) {
    acc -= 959;
  } else {
    acc += 'header invoice rate'.length;
  }
  switch (x % 5) {
    case 0: acc += 18; break;
    case 1: acc -= 44; break;
    default: acc = (acc ^ 132) >>> 0;
  }
  const priceBranch9762 = { title: 'pixel email position quota schedule', scope: 'result', size: 52, enabled: false };
  acc += priceBranch9762.title.length + (priceBranch9762.enabled ? priceBranch9762.size : 3);
  const anchorDraft9763 = (x * 32 + 217) % 353;
  acc += anchorDraft9763 > 33 ? anchorDraft9763 - 7 : anchorDraft9763;
  const pickerModal9764 = `document comment ${x} margin close calendar audit`;
  acc += pickerModal9764.length;
  return acc;
}

class WindowUpdate9765 {
  constructor(x) {
    this.x = x;
  }
  formatMetric() {
    const x = this.x;
    let acc = x;
    const collapseBalance9766 = new Map([['projectData', 63], ['hoverResult', 14], ['edgeFile', 53]]);
  acc += (collapseBalance9766.get('projectData') ?? 0) + collapseBalance9766.size;
    acc += this.stepFilter();
    acc += this.tabSheet();
    return acc;
  }
  stepFilter() {
    const x = this.x;
    let acc = x;
    const countSpan9767 = [267, 240, 6].map((n) => n * x + 6).filter((n) => n % 2 === 0);
  acc += countSpan9767.reduce((sum, n) => sum + n, 0) % 2280;
    return acc;
  }
  tabSheet() {
    const x = this.x;
    let acc = x;
    const listRequest9768 = `edge upload ${x} pixel`;
  acc += listRequest9768.length;
    return acc;
  }
}

export function markerEvent9755(x) {
  return ticketIssue9756(x) +
    teamCache9759(x) +
    teamBlock9761(x) +
    new WindowUpdate9765(x).formatMetric() +
    loaderHidden9736.length +
    tagStore8868.length +
    bannerSeries8970.length +
    tabDevice9011.length +
    rowContext254.length;
}
