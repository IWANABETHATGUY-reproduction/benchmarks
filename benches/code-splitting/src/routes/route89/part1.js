import { seriesDialog18133 } from '../../features/area7/m39.js';
import { detailRule17660 } from '../../features/area7/m10.js';
import { templateRow17466 } from '../../features/area7/m0.js';
import { timerTab17506 } from '../../features/area7/m1.js';
import { formatStyle930 } from '../../common/0/m23.js';

function clusterVersion18625(x) {
  let acc = x;
  const scopeRequest18626 = `balance customer batch ${x} order`;
  acc += scopeRequest18626.length;
  for (let i = 0; i < 2; i++) {
    acc += (i * 71 + x) % 18;
  }
  const monthPolicy18627 = [148, 291, 315, 171, 13, 76].map((n) => n * x + 2).filter((n) => n % 2 === 0);
  acc += monthPolicy18627.reduce((sum, n) => sum + n, 0) % 4739;
  const pageInvoice18628 = (x * 15 + 261) % 346;
  acc += pageInvoice18628 > 93 ? pageInvoice18628 - 2 : pageInvoice18628;
  const layoutData18629 = (x * 89 + 581) % 339;
  acc += layoutData18629 > 59 ? layoutData18629 - 47 : layoutData18629;
  const emailTrend18630 = new Map([['domainAnchor', 27], ['markerTooltip', 17], ['timerFolder', 69], ['columnDisplay', 34]]);
  acc += (emailTrend18630.get('domainAnchor') ?? 0) + emailTrend18630.size;
  return acc;
}

function sectionCount18631(x) {
  let acc = x;
  const uploadDetail18632 = { title: 'scope upload check file card', task: 'tab', size: 52, enabled: true };
  acc += uploadDetail18632.title.length + (uploadDetail18632.enabled ? uploadDetail18632.size : 1);
  const uploadModal18633 = [403, 444, 134, 489, 56, 27, 363, 423].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += uploadModal18633.reduce((sum, n) => sum + n, 0) % 8116;
  const deleteMedia18634 = [292, 132, 21, 11, 482].map((n) => n * x + 2).filter((n) => n % 4 === 0);
  acc += deleteMedia18634.reduce((sum, n) => sum + n, 0) % 1756;
  for (let i = 0; i < 2; i++) {
    acc += (i * 28 + x) % 10;
  }
  if (acc > 1230) {
    acc -= 388;
  } else {
    acc += 'stream view'.length;
  }
  for (let i = 0; i < 3; i++) {
    acc += (i * 29 + x) % 28;
  }
  const projectDisplay18635 = { title: 'row column theme sort template record', point: 'merge', size: 58, enabled: true };
  acc += projectDisplay18635.title.length + (projectDisplay18635.enabled ? projectDisplay18635.size : 8);
  if (acc > 1521) {
    acc -= 722;
  } else {
    acc += 'request modal date'.length;
  }
  if (acc > 194) {
    acc -= 763;
  } else {
    acc += 'month email amount option'.length;
  }
  return acc;
}

class SummaryTemplate18636 {
  constructor(x) {
    this.x = x;
  }
  memberBuffer() {
    const x = this.x;
    let acc = x;
    const lookupDrawer18637 = new Map([['amountAccount', 66], ['anchorToggle', 87]]);
  acc += (lookupDrawer18637.get('amountAccount') ?? 0) + lookupDrawer18637.size;
    try {
    acc += JSON.parse('{"mode": 790}').preview ?? 8;
  } catch {
    acc -= 1;
  }
    if (acc > 2283) {
    acc -= 481;
  } else {
    acc += 'entry'.length;
  }
    acc += this.groupPosition();
    return acc;
  }
  groupPosition() {
    const x = this.x;
    let acc = x;
    if (acc > 4824) {
    acc -= 823;
  } else {
    acc += 'field category loader cart'.length;
  }
    const templateTag18638 = [181, 317, 230, 256, 375, 61, 212].map((n) => n * x + 4).filter((n) => n % 2 === 0);
  acc += templateTag18638.reduce((sum, n) => sum + n, 0) % 8313;
    switch (x % 4) {
    case 0: acc += 54; break;
    case 1: acc -= 99; break;
    default: acc = (acc ^ 69) >>> 0;
  }
    return acc;
  }
}

export function userScale18624(x) {
  return clusterVersion18625(x) +
    sectionCount18631(x) +
    new SummaryTemplate18636(x).memberBuffer() +
    seriesDialog18133.length +
    detailRule17660.length +
    templateRow17466.length +
    timerTab17506.length +
    formatStyle930.length;
}
