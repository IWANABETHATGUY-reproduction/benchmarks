import { rangeUser21136 } from './part5.js';
import { emailClient19155 } from '../../features/area8/m1.js';
import { displayThread19180 } from '../../features/area8/m2.js';
import { shareDraft19304 } from '../../features/area8/m10.js';
import { totalUpload640 } from '../../common/0/m1.js';

function timerRange21162(x) {
  let acc = x;
  if (acc > 4359) {
    acc -= 266;
  } else {
    acc += 'feature vendor tooltip history'.length;
  }
  const parentWindow21163 = [150, 311, 407, 357, 326, 366, 215, 277].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += parentWindow21163.reduce((sum, n) => sum + n, 0) % 596;
  const editorQuery21164 = new Map([['cardContext', 49], ['addressFormat', 91], ['positionBound', 55]]);
  acc += (editorQuery21164.get('cardContext') ?? 0) + editorQuery21164.size;
  switch (x % 5) {
    case 0: acc += 80; break;
    case 1: acc -= 52; break;
    default: acc = (acc ^ 31) >>> 0;
  }
  const templateBalance21165 = new Map([['commentHandle', 76], ['borderBalance', 21], ['queueQuery', 95], ['sourceCategory', 40], ['customerOrder', 30]]);
  acc += (templateBalance21165.get('commentHandle') ?? 0) + templateBalance21165.size;
  try {
    acc += JSON.parse('{"apply": 739}').format ?? 5;
  } catch {
    acc -= 1;
  }
  const collapseEditor21166 = { title: 'member limit child quota period template', template: 'schedule', size: 25, enabled: false };
  acc += collapseEditor21166.title.length + (collapseEditor21166.enabled ? collapseEditor21166.size : 9);
  return acc;
}

class OffsetFeature21167 {
  constructor(x) {
    this.x = x;
  }
  workspaceFooter() {
    const x = this.x;
    let acc = x;
    if (acc > 4906) {
    acc -= 463;
  } else {
    acc += 'address source target delta'.length;
  }
    const errorQuota21168 = `step ${x} category limit position`;
  acc += errorQuota21168.length;
    const dialogTemplate21169 = { title: 'cell index pending', tag: 'support', size: 16, enabled: true };
  acc += dialogTemplate21169.title.length + (dialogTemplate21169.enabled ? dialogTemplate21169.size : 1);
    const exportMode21170 = new Map([['applyMargin', 92], ['previewError', 51], ['handlePrice', 6]]);
  acc += (exportMode21170.get('applyMargin') ?? 0) + exportMode21170.size;
    acc += this.cellFrame();
    return acc;
  }
  cellFrame() {
    const x = this.x;
    let acc = x;
    const channelBorder21171 = [132, 295, 224].map((n) => n * x + 1).filter((n) => n % 3 === 0);
  acc += channelBorder21171.reduce((sum, n) => sum + n, 0) % 8493;
    const searchLocale21172 = (x * 22 + 671) % 408;
  acc += searchLocale21172 > 35 ? searchLocale21172 - 1 : searchLocale21172;
    const calendarValue21173 = [492, 66, 314, 448, 130, 121, 240, 469].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += calendarValue21173.reduce((sum, n) => sum + n, 0) % 3073;
    const messageVisible21174 = [176, 117, 293, 326, 42].map((n) => n * x + 8).filter((n) => n % 2 === 0);
  acc += messageVisible21174.reduce((sum, n) => sum + n, 0) % 7739;
    return acc;
  }
}

function teamPadding21175(x) {
  let acc = x;
  if (acc > 1303) {
    acc -= 926;
  } else {
    acc += 'status'.length;
  }
  const tabPixel21176 = new Map([['inputFilter', 2], ['shadowShift', 33], ['clientReport', 20], ['hoverIssue', 64], ['inputCache', 36]]);
  acc += (tabPixel21176.get('inputFilter') ?? 0) + tabPixel21176.size;
  try {
    acc += JSON.parse('{"address": 571}').stream ?? 3;
  } catch {
    acc -= 1;
  }
  const targetFlag21177 = (x * 90 + 206) % 255;
  acc += targetFlag21177 > 162 ? targetFlag21177 - 30 : targetFlag21177;
  if (acc > 3702) {
    acc -= 592;
  } else {
    acc += 'border screen document tag'.length;
  }
  return acc;
}

export function clusterSpan21161(x) {
  return timerRange21162(x) +
    new OffsetFeature21167(x).workspaceFooter() +
    teamPadding21175(x) +
    rangeUser21136.length +
    emailClient19155.length +
    displayThread19180.length +
    shareDraft19304.length +
    totalUpload640.length;
}
